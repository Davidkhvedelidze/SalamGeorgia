# Salam Georgia Tours

Premium, family-friendly Georgia travel website for Gulf/GCC travelers. Built with Next.js App Router, TypeScript, Tailwind CSS, and Next.js Route Handlers as the backend.

## Current MVP

- Distinctive responsive editorial landing page
- Private journey ideas and destination sections
- WhatsApp lead links
- Trip planner form connected to `POST /api/trip-requests`
- Server-side validation, honeypot protection, and lightweight rate limiting
- `GET /api/health` health endpoint
- SEO metadata
- Repo-scoped Codex skills
- GitHub Actions lint/build workflow

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=995XXXXXXXXX
```

The WhatsApp number should contain digits only in production.

## Backend endpoints

### `GET /api/health`

Returns service status and timestamp.

### `POST /api/trip-requests`

Accepts:

```json
{
  "fullName": "Example Guest",
  "whatsapp": "+966...",
  "country": "Saudi Arabia",
  "travelDates": "12–18 September",
  "adults": 2,
  "children": 1,
  "interests": ["Mountains", "Tbilisi"],
  "airportPickup": "not-sure",
  "message": "We prefer a relaxed pace."
}
```

The current service logs validated requests on the server and returns a request reference. Replace `lib/server/trip-request.service.ts` with PostgreSQL, Supabase, Sanity, CRM, or email persistence before accepting production leads.

## Quality checks

```bash
npm run lint
npm run build
```

## Suggested next steps

1. Replace the placeholder WhatsApp number.
2. Add real brand photography and an Open Graph image.
3. Connect trip requests to durable storage and email notification.
4. Add English/Arabic localization.
5. Create real tour-detail pages and booking policies.
