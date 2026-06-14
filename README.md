# MIH Gems — Premium Moissanite Gemstones

A luxury business website for **MIH Gems**, specialists in premium moissanite gemstones. Built with React, Vite, and Tailwind CSS.

## Features

- Luxury black & gold design with premium jewelry aesthetics
- Four pages: Home, Collection, About, Contact
- Inquiry-based sales via WhatsApp (no cart or payments)
- Floating WhatsApp button on all pages
- SEO-friendly meta tags with react-helmet-async
- Fully mobile responsive with smooth animations

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router DOM
- React Helmet Async

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy

The site is ready to deploy on **Vercel**, **Netlify**, or any static host:

- **Vercel:** Connect repo — `vercel.json` handles SPA routing
- **Netlify:** Connect repo — `public/_redirects` handles SPA routing

After deploying, update the domain in `public/sitemap.xml`, `public/robots.txt`, and `src/components/SEO.jsx` if your URL differs from `mihgems.com`.

## Contact Integration

- **WhatsApp:** +91 78928 56900
- **Instagram:** [@mih_gems_](https://www.instagram.com/mih_gems_)

## Project Structure

```
src/
├── components/     # Reusable UI components
├── data/           # Gemstone catalog data
├── pages/          # Route pages
├── utils/          # WhatsApp URL helpers
├── App.jsx         # Router setup
└── main.jsx        # Entry point
```
