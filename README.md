# Ahmad Ali — Ecom With Ahmad Portfolio

Personal portfolio website for **Ahmad Ali** (`ECOM WITH AHMAD`), built with React.js, Vite, Tailwind CSS, and Lucide React.

## Tech Stack

- **React 19** (ES6+ functional components & hooks)
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Adding Your Custom Assets

Place your media files inside `public/`:

- `public/images/ahmad-profile.png` — Your professional portrait photograph
- `public/images/project-urbancart.png` — Screenshot of `https://myurbancart.netlify.app/`
- `public/images/project-shopify.png` — Screenshot of `https://urbancart-q95zkan4.myshopify.com/`
- `public/images/social-media-poster.png` — Poster image for the video showcase
- `public/videos/social-media-growth.mp4` — 16:9 showcase video

Clean visual placeholders are rendered automatically whenever an optional image or video file is not yet placed in `public/`.

## Configuring the Contact Form (EmailJS)

Your EmailJS Service ID (`service_ymux81j`) and Template ID (`template_m47809n`) are already wired in [siteConfig.js](src/data/siteConfig.js).

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open your [EmailJS Account Settings](https://dashboard.emailjs.com/admin/account) and copy your **Public Key**.
3. Set it in `.env` (or directly in `src/data/siteConfig.js`):
   ```env
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```
4. Restart `npm run dev` after editing `.env`.

If no Public Key is configured yet, the form validates all inputs and provides direct `mailto:` and WhatsApp fallback buttons without faking a submission.
