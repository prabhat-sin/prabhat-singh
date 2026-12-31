# Prabhat Vinod Singh — Portfolio

Editorial engineering portfolio built with React, TypeScript, Vite, and Tailwind CSS v4.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Fonts: Newsreader, Plus Jakarta Sans, IBM Plex Mono

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

### Option 1: Vercel CLI (Fastest from this folder)

```bash
npx vercel
```

Follow the prompts (accept the detected Vite defaults), then run:

```bash
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. Push the `portfolio` folder to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. If the repository contains multiple folders, set **Root Directory** to `portfolio`.
4. Confirm Framework Preset is **Vite**, Build Command is `npm run build`, and Output Directory is `dist` (preconfigured in `vercel.json`).
5. Click **Deploy**.
