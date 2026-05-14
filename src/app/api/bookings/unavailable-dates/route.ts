import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [bookings, blockedDates] = await Promise.all([
      prisma.booking.findMany({
        where: { status: { in: ["pending", "confirmed"] } },
        select: { checkIn: true, checkOut: true },
      }),
      prisma.blockedDate.findMany({
        select: { startDate: true, endDate: true },
      }),
    ]);

    const ranges = [
      ...bookings.map((b) => ({
        start: b.checkIn.toISOString(),
        end: b.checkOut.toISOString(),
      })),
      ...blockedDates.map((d) => ({
        start: d.startDate.toISOString(),
        end: d.endDate.toISOString(),
      })),
    ];

    return NextResponse.json(ranges);
  } catch {
    return NextResponse.json([], { status: 500 });
  }
}
