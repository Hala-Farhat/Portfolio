# Hala Farhat — Portfolio

Interactive portfolio built with React, TypeScript, and Vite. Features a book-style layout with scroll mode, dark/light theme, and a contact form backed by Vercel serverless functions.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Vercel (deployment + API routes)
- Resend (contact email)

## Getting Started

```bash
# Install dependencies
npm install

# Copy env template and add your Resend API key
cp .env.example .env

# Run dev server
npm run dev

# Production build
npm run build
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | API key from [Resend](https://resend.com) for the contact form |

Copy `.env.example` to `.env` locally. On Vercel, add `RESEND_API_KEY` in **Project Settings → Environment Variables**.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |

## Deploy

This project is configured for [Vercel](https://vercel.com). Connect the GitHub repo and set `RESEND_API_KEY` in the dashboard.
