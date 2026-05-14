import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { useTranslations, useLocale } from "next-intl";
import { formatPrice } from "@/lib/pricing";

async function getBooking(id: string) {
  try {
    return await prisma.booking.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

function ConfirmationContent({
  booking,
}: {
  booking: {
    id: string;
    guestName: string;
    guestEmail: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    totalPrice: number;
  };
}) {
  const t = useTranslations("confirmation");
  const locale = useLocale();

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 flex items-center justify-center">
      <div className="max-w-lg w-full text-center">
        {/* Icon */}
        <div className="flex items-center justify-center w-20 h-20 bg-gold/10 border border-gold/30 rounded-full mx-auto mb-8">
          <CheckCircle2 size={36} className="text-gold" />
        </div>

        <p className="text-gold text-xs font-sans font-semibold tracking-[0.4em] uppercase mb-3">
          Riad Dar Zitoun
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-cream mb-3">
          {t("title")}
        </h1>
        <p className="text-cream/60 font-sans text-sm mb-8">{t("subtitle")}</p>

        {/* Reference */}
        <div className="bg-surface border border-gold/20 p-4 mb-6">
          <p className="text-xs font-sans text-cream/40 uppercase tracking-widest mb-2">
            {t("reference")}
          </p>
          <p className="font-mono text-2xl text-gold tracking-[0.3em]">
            {booking.id.slice(0, 8).toUpperCase()}
          </p>
        </div>

        {/* Details */}
        <div className="bg-surface border border-surface-2 text-left mb-6">
          {[
            { key: "guest", value: booking.guestName },
            {
              key: "checkin",
              value: format(booking.checkIn, "dd MMMM yyyy", { locale: fr }),
            },
            {
              key: "checkout",
              value: format(booking.checkOut, "dd MMMM yyyy", { locale: fr }),
            },
            {
              key: "guests",
              value: `${booking.guests} personne(s)`,
            },
            {
              key: "total",
              value: formatPrice(booking.totalPrice),
            },
          ].map(({ key, value }) => (
            <div
              key={key}
              className="flex justify-between items-center px-5 py-3 border-b border-surface-2 last:border-b-0"
            >
              <span className="text-sm font-sans text-cream/50">
                {t(`details.${key}` as Parameters<typeof t>[0])}
              </span>
              <span className="text-sm font-sans text-cream font-semibold">{value}</span>
            </div>
          ))}
        </div>

        <p className="text-cream/40 font-sans text-sm mb-8">
          {t("description", { email: booking.guestEmail })}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={`/${locale}`}
            className="text-xs font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors px-6 py-3 uppercase"
          >
            {t("backHome")}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="text-xs font-sans font-bold tracking-widest text-gold border border-gold/40 hover:border-gold transition-colors px-6 py-3 uppercase"
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default async function ConfirmationPage({
  searchParams,
  params: { locale },
}: {
  searchParams: { bookingId?: string };
  params: { locale: string };
}) {
  const { bookingId } = searchParams;
  if (!bookingId) notFound();

  const booking = await getBooking(bookingId);
  if (!booking) notFound();

  return <ConfirmationContent booking={booking} />;
}
