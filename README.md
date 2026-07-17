# Jadhav Multispeciality Hospital — Website

Built for Skuffy Technologies. Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion + Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Notes

- **Fonts**: Playfair Display, Inter, Manrope load via `next/font/google` in `app/layout.tsx` — this requires network access to fonts.googleapis.com at build time (works on any normal machine or CI/Vercel).
- **Images**: hero, doctor, and gallery images currently use Unsplash placeholder URLs (`lib/data/site.ts`, `components/Hero.tsx`, `components/DoctorSection.tsx`). Swap these for real hospital photography before launch — that alone will meaningfully lift the site's authenticity.
- **Content**: hospital details, doctor bio, testimonials, and FAQs live in `lib/data/site.ts`. All 13 treatment pages (symptoms, causes, diagnosis, approach, diet, FAQs) live in `lib/data/treatments.ts` — edit or extend this array to add more conditions; routes are generated automatically.
- **Appointment form**: currently client-side only (shows a success state). Wire the `onSubmit` in `components/AppointmentForm.tsx` to your backend, WhatsApp API, or email service before launch.
- **AI Assistant**: `components/AIAssistant.tsx` is a branded entry point (quick links to booking/calling). Swap in a real chat backend if/when you want live AI responses.
- **Colors**: full palette + fonts as CSS variables in `app/globals.css` — change once, updates everywhere.

## Routes

- `/` — Home
- `/about` — Hospital story, values, timeline
- `/doctor` — Dr. Sachin Jadhav
- `/facilities` — All 17 facilities
- `/treatments` — Index of all 13 conditions
- `/treatments/[slug]` — Individual treatment pages (SEO metadata + schema per page)
- `/gallery`
- `/contact` — Appointment form + map + emergency line
