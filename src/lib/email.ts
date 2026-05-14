import { Resend } from "resend";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const resend = new Resend(process.env.RESEND_API_KEY);

interface BookingEmailData {
  bookingId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  nights: number;
  totalPrice: number;
}

export async function sendGuestConfirmationEmail(data: BookingEmailData) {
  const checkInStr = format(data.checkIn, "dd MMMM yyyy", { locale: fr });
  const checkOutStr = format(data.checkOut, "dd MMMM yyyy", { locale: fr });

  await resend.emails.send({
    from: "Riad Dar Zitoun <noreply@riadDarZitoun.com>",
    to: data.guestEmail,
    subject: `Réservation confirmée — Riad Dar Zitoun [${data.bookingId.slice(0, 8).toUpperCase()}]`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Georgia, serif; background: #0d0d0d; color: #f5f0e8; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; padding: 40px 0; border-bottom: 1px solid #c9a96e; }
            .header h1 { font-size: 28px; color: #c9a96e; letter-spacing: 3px; margin: 0; }
            .header p { color: #a0a0a0; margin: 8px 0 0; font-family: sans-serif; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; }
            .body { padding: 40px 0; }
            .greeting { font-size: 22px; margin-bottom: 16px; }
            .text { color: #c0b8a8; line-height: 1.7; font-family: sans-serif; font-size: 15px; }
            .table { width: 100%; border-collapse: collapse; margin: 32px 0; background: #1a1a1a; border-radius: 8px; overflow: hidden; }
            .table td { padding: 14px 20px; border-bottom: 1px solid #2a2a2a; font-family: sans-serif; font-size: 14px; }
            .table td:first-child { color: #a0a0a0; width: 40%; }
            .table td:last-child { color: #f5f0e8; font-weight: 600; }
            .table tr:last-child td { border-bottom: none; }
            .total-row td { background: #222; font-size: 16px; }
            .total-row td:last-child { color: #c9a96e; font-size: 18px; }
            .ref { background: #1a1a1a; border: 1px solid #c9a96e; border-radius: 6px; padding: 16px 20px; margin: 24px 0; text-align: center; }
            .ref span { font-size: 11px; text-transform: uppercase; letter-spacing: 3px; color: #a0a0a0; font-family: sans-serif; display: block; margin-bottom: 8px; }
            .ref strong { font-size: 20px; color: #c9a96e; letter-spacing: 4px; font-family: monospace; }
            .cta { text-align: center; margin: 32px 0; }
            .cta a { background: #c9a96e; color: #0d0d0d; padding: 14px 32px; text-decoration: none; font-family: sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; border-radius: 2px; }
            .footer { border-top: 1px solid #2a2a2a; padding-top: 32px; text-align: center; color: #6a6a6a; font-family: sans-serif; font-size: 12px; line-height: 1.8; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>RIAD DAR ZITOUN</h1>
              <p>Médina de Marrakech · Maroc</p>
            </div>
            <div class="body">
              <p class="greeting">Cher(e) ${data.guestName},</p>
              <p class="text">
                Votre réservation au Riad Dar Zitoun est confirmée. Nous avons hâte de vous accueillir dans notre demeure et de vous faire vivre une expérience marocaine authentique et inoubliable.
              </p>

              <div class="ref">
                <span>Référence de réservation</span>
                <strong>${data.bookingId.slice(0, 8).toUpperCase()}</strong>
              </div>

              <table class="table">
                <tr><td>Arrivée</td><td>${checkInStr} · à partir de 15h00</td></tr>
                <tr><td>Départ</td><td>${checkOutStr} · avant 11h00</td></tr>
                <tr><td>Durée du séjour</td><td>${data.nights} nuit(s)</td></tr>
                <tr><td>Nombre de voyageurs</td><td>${data.guests} personne(s)</td></tr>
                <tr class="total-row"><td>Montant payé</td><td>${data.totalPrice.toLocaleString("fr-FR")} €</td></tr>
              </table>

              <p class="text">
                <strong style="color: #c9a96e;">Informations d'arrivée :</strong><br>
                Notre équipe vous contactera dans les 24 heures pour vous communiquer l'adresse précise du riad et les instructions d'arrivée. En cas d'urgence, contactez-nous au +212 6 00 00 00 00.
              </p>

              <div class="cta">
                <a href="${process.env.NEXT_PUBLIC_BASE_URL}/fr/contact">Nous contacter</a>
              </div>
            </div>
            <div class="footer">
              <p>Riad Dar Zitoun · Derb Sidi Bouamar, Médina · Marrakech 40000, Maroc</p>
              <p>contact@riadDarZitoun.com · +212 6 00 00 00 00</p>
            </div>
          </div>
        </body>
      </html>
    `,
  });
}

export async function sendOwnerNotificationEmail(data: BookingEmailData) {
  const checkInStr = format(data.checkIn, "dd/MM/yyyy");
  const checkOutStr = format(data.checkOut, "dd/MM/yyyy");

  await resend.emails.send({
    from: "Riad Dar Zitoun <noreply@riadDarZitoun.com>",
    to: process.env.OWNER_EMAIL!,
    subject: `Nouvelle réservation — ${data.guestName} — ${checkInStr} → ${checkOutStr}`,
    html: `
      <h2>Nouvelle réservation reçue</h2>
      <ul>
        <li><strong>Référence :</strong> ${data.bookingId.slice(0, 8).toUpperCase()}</li>
        <li><strong>Nom :</strong> ${data.guestName}</li>
        <li><strong>Email :</strong> ${data.guestEmail}</li>
        <li><strong>Téléphone :</strong> ${data.guestPhone}</li>
        <li><strong>Arrivée :</strong> ${checkInStr}</li>
        <li><strong>Départ :</strong> ${checkOutStr}</li>
        <li><strong>Nuits :</strong> ${data.nights}</li>
        <li><strong>Voyageurs :</strong> ${data.guests}</li>
        <li><strong>Total :</strong> ${data.totalPrice.toLocaleString("fr-FR")} €</li>
      </ul>
    `,
  });
}
