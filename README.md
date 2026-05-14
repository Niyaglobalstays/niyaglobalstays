# Riad Dar Zitoun — Site web de location

Site vitrine et de réservation pour un riad de luxe dans la médina de Marrakech.

## Stack technique

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — thème dark luxury personnalisé
- **next-intl** — FR / EN / ES
- **Prisma + SQLite** — base de données locale
- **Stripe** — paiement sécurisé
- **Resend** — emails de confirmation

---

## Démarrage rapide

### 1. Prérequis

- Node.js 18+ ([télécharger](https://nodejs.org))
- Un compte [Stripe](https://stripe.com) (gratuit)
- Un compte [Resend](https://resend.com) (gratuit jusqu'à 100 emails/mois)

### 2. Installation

```bash
cd riad-website
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Variables d'environnement

Éditer le fichier `.env.local` avec vos vraies clés :

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
RESEND_API_KEY=re_...
OWNER_EMAIL=votre-email@example.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**Stripe :** Récupérez vos clés sur https://dashboard.stripe.com/apikeys

**Resend :** Récupérez votre clé sur https://resend.com/api-keys

### 4. Lancer le serveur de développement

```bash
# Terminal 1 — Next.js
npm run dev

# Terminal 2 — Forward des webhooks Stripe (optionnel pour tester le paiement complet)
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Ouvrir [http://localhost:3000](http://localhost:3000)

---

## Ajouter vos photos

Placez vos photos dans `public/images/` :

```
public/images/
├── hero/
│   └── riad-hero.jpg          ← Photo principale (recommandé: 1920×1080)
└── gallery/
    ├── 01-courtyard.jpg       ← Cour intérieure
    ├── 02-pool.jpg            ← Piscine
    ├── 03-bedroom-sultan.jpg  ← Suite Sultan
    ├── 04-bedroom-majorelle.jpg
    ├── 05-terrace.jpg         ← Terrasse
    ├── 06-hammam.jpg
    ├── 07-salon.jpg
    ├── 08-dining.jpg
    └── 09-garden.jpg
```

Format recommandé : JPEG, minimum 1200px de large.

---

## Personnalisation

### Nom et informations du riad

Éditer `src/lib/riad-data.ts` :
```ts
export const RIAD = {
  name: "Riad Dar Zitoun",
  maxGuests: 12,
  bedrooms: 5,
  // ...
};
```

### Tarifs

Éditer `src/lib/pricing.ts` :
```ts
export const NIGHTLY_RATE = 450;  // EUR par nuit
export const CLEANING_FEE = 120;  // Frais de ménage
export const TAX_RATE = 0.10;     // 10% taxes
```

### Textes et traductions

Éditer les fichiers JSON :
- `messages/fr.json` — Français
- `messages/en.json` — Anglais
- `messages/es.json` — Espagnol

### Couleurs et design

Éditer `tailwind.config.ts` — les couleurs principales :
```ts
gold: { DEFAULT: "#c9a96e" }  // Couleur accent
background: "#0d0d0d"          // Fond principal
```

---

## Gérer les disponibilités

### Via Prisma Studio (interface admin)

```bash
npx prisma studio
# Ouvre http://localhost:5555
```

Vous pouvez y ajouter des `BlockedDate` pour bloquer des périodes (maintenance, usage personnel, etc.) et voir toutes les réservations.

### Statuts de réservation

- `pending` — en attente de confirmation
- `confirmed` — paiement validé
- `cancelled` — annulé / remboursé

---

## Tester le paiement

Utiliser les cartes de test Stripe :

| Carte | Résultat |
|-------|----------|
| `4242 4242 4242 4242` | Paiement réussi |
| `4000 0000 0000 0002` | Carte refusée |
| `4000 0025 0000 3155` | Authentification 3D Secure |

Date d'expiration : n'importe quelle date future. CVV : n'importe quel chiffre.

---

## Déploiement

### Railway.app (recommandé — SQLite compatible)

1. Pousser le code sur GitHub
2. Connecter le repo sur [railway.app](https://railway.app)
3. Ajouter les variables d'environnement dans le dashboard
4. Changer `NEXT_PUBLIC_BASE_URL` vers votre domaine de production
5. Configurer le webhook Stripe avec votre URL de production :
   `https://votre-domaine.com/api/stripe/webhook`

### Vercel + Turso (alternative sans serveur)

Changer le provider Prisma de `sqlite` vers `libsql` et utiliser Turso comme base de données.

---

## Structure du projet

```
src/
├── app/[locale]/          — Pages (homepage, riad, booking, contact)
├── app/api/               — Routes API (Stripe, réservations, contact)
├── components/
│   ├── layout/            — Navbar, Footer, LocaleSwitcher
│   ├── home/              — Sections homepage
│   ├── riad/              — Composants page riad
│   ├── booking/           — Formulaire de réservation + Stripe
│   └── ui/                — Composants réutilisables
├── lib/                   — Utilitaires (prisma, stripe, pricing, email)
├── hooks/                 — Hooks React
└── messages/              — Traductions (fr, en, es)
```
