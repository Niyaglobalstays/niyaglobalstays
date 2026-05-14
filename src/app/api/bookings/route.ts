import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { calculatePrice } from "@/lib/pricing";
import { sendGuestConfirmationEmail, sendOwnerNotificationEmail } from "@/lib/email";
import { differenceInDays } from "date-fns";

const schema = z.object({
  paymentIntentId: z.string().min(1),
  guestName: z.string().min(1),
  guestEmail: z.string().email(),
  guestPhone: z.string().min(1),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guests: z.number().int().min(1).max(12),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Verify PaymentIntent with Stripe server-side
    const paymentIntent = await stripe.paymentIntents.retrieve(data.paymentIntentId);

    if (paymentIntent.status !== "succeeded") {
      return NextResponse.json(
        { error: "Le paiement n'a pas été confirmé" },
        { status: 402 }
      );
    }

    // Idempotency: check if booking already exists for this payment
    const existing = await prisma.booking.findFirst({
      where: { stripePmtIntentId: data.paymentIntentId },
    });
    if (existing) {
      return NextResponse.json({ bookingId: existing.id });
    }

    const checkIn = new Date(data.checkIn);
    const checkOut = new Date(data.checkOut);
    const nights = differenceInDays(checkOut, checkIn);
    const { base, cleaning, taxes, total } = calculatePrice(checkIn, checkOut);

    // Race-condition protection inside a transaction
    const booking = await prisma.$transaction(async (tx) => {
      const conflict = await tx.booking.findFirst({
        where: {
          status: { in: ["pending", "confirmed"] },
          id: { not: undefined },
          AND: [
            { checkIn: { lt: checkOut } },
            { checkOut: { gt: checkIn } },
          ],
        },
      });

      if (conflict) {
        // Refund the payment since we can't honor it
        await stripe.refunds.create({ payment_intent: data.paymentIntentId });
        throw new Error("CONFLICT");
      }

      return tx.booking.create({
        data: {
          guestName: data.guestName,
          guestEmail: data.guestEmail,
          guestPhone: data.guestPhone,
          checkIn,
          checkOut,
          guests: data.guests,
          nights,
          basePrice: base,
          cleaningFee: cleaning,
          taxes,
          totalPrice: total,
          stripePmtIntentId: data.paymentIntentId,
          status: "confirmed",
          notes: data.notes,
        },
      });
    });

    // Send emails in parallel (non-blocking — don't fail the booking if emails fail)
    Promise.all([
      sendGuestConfirmationEmail({
        bookingId: booking.id,
        guestName: data.guestName,
        guestEmail: data.guestEmail,
        guestPhone: data.guestPhone,
        checkIn,
        checkOut,
        guests: data.guests,
        nights,
        totalPrice: total,
      }),
      sendOwnerNotificationEmail({
        bookingId: booking.id,
        guestName: data.guestName,
        guestEmail: data.guestEmail,
        guestPhone: data.guestPhone,
        checkIn,
        checkOut,
        guests: data.guests,
        nights,
        totalPrice: total,
      }),
    ]).catch((e) => console.error("Email error:", e));

    return NextResponse.json({ bookingId: booking.id });
  } catch (error) {
    if (error instanceof Error && error.message === "CONFLICT") {
      return NextResponse.json(
        { error: "Ces dates ne sont plus disponibles. Votre paiement a été remboursé." },
        { status: 409 }
      );
    }
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error("Booking creation error:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
