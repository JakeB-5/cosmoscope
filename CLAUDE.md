# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CosmoScope is a real-time space dashboard built with Next.js 16 (App Router), TypeScript 5, and Tailwind CSS 4. It displays NASA APOD, near-Earth asteroids, ISS position, Mars rover photos, and space weather data from NASA Open APIs.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## Architecture

- **API routes** (`src/app/api/`) are server-side proxies to NASA APIs. They keep `NASA_API_KEY` hidden from the client and handle caching via Next.js `revalidate`.
- **NASA client** (`src/lib/nasa.ts`) is server-only. All NASA API calls go through this module.
- **Components** (`src/components/`) are all `"use client"` components that fetch from internal `/api/*` routes and manage their own loading/error states.
- **ISS Tracker** is the only real-time component (5-second polling with `force-dynamic` API route). All other data is cached for 1 hour or more.

## Key Patterns

- `GlassCard` is the shared card wrapper with glassmorphism styling. All dashboard widgets use it.
- API routes catch errors and return safe fallback responses (empty arrays / error JSON) — components should handle both success and failure.
- Image domains are allowlisted in `next.config.ts` for `next/image` (NASA domains with wildcard `**.nasa.gov`).
- Environment: `NASA_API_KEY` in `.env.local`. `DEMO_KEY` works with 30 req/hour; free key from api.nasa.gov gives 1,000 req/hour.
