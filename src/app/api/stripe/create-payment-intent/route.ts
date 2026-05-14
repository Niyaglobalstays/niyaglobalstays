import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { calculatePrice, toCents, MIN_STAY_NIGHTS } from "@/lib/pricing";
import { differenceInDays } from "date-fns";

const schema = z.object({
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guests: z.number().int().min(1).max(12),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { checkIn: checkInStr, checkOut: checkOutStr, guests } = schema.parse(body);

    const checkIn = new Date(checkInStr);
    const checkOut = new Date(checkOutStr);
    const nights = differenceInDays(checkOut, checkIn);

    if (nights < MIN_STAY_NIGHTS) {
      return NextResponse.json(
        { error: "Séjour minimum de 2 nuits requis" },
        { status: 400 }
      );
    }

    // Check for conflicting bookings server-side
    const conflict = await prisma.booking.findFirst({
      where: {
        status: { in: ["pending", "confirmed"] },
        AND: [
          { checkIn: { lt: checkOut } },
          { checkOut: { gt: checkIn } },
        ],
      },
    });

    if (conflict) {
      return NextResponse.json(
        { error: "Ces dates ne sont plus disponibles" },
        { status: 409 }
      );
    }

    const { total } = calculatePrice(checkIn, checkOut);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: toCents(total),
      currency: "eur",
      metadata: {
        checkIn: checkInStr,
        checkOut: checkOutStr,
        guests: guests.toString(),
        nights: nights.toString(),
      },
      description: `Riad Dar Zitoun — ${checkInStr.split("T")[0]} → ${checkOutStr.split("T")[0]}`,
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      totalPrice: total,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error("Payment intent error:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
