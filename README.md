# Sankalp & Nancy Wedding Invitation

A Vite + React + TypeScript project using the invitation artwork supplied in the original PDF.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Upload the contents of this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Add venue and RSVP links

Open `src/App.tsx` and set:

- `MAP_URL` to the real Google Maps link.
- `WHATSAPP_NUMBER` to the WhatsApp number with country code and digits only.

The original invitation artwork is in `public/designs/`.
