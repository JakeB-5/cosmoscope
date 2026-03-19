# 🔭 CosmoScope

Real-time space dashboard powered by NASA Open APIs. Track near-Earth asteroids, ISS position, Mars rover photos, space weather, and the Astronomy Picture of the Day — all in one beautiful dark-themed interface.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Astronomy Picture of the Day** — NASA's daily curated space imagery with descriptions
- **Near-Earth Asteroid Tracker** — Real-time list of asteroids approaching Earth, sorted by miss distance, with hazard indicators
- **ISS Live Tracker** — International Space Station position updated every 5 seconds with trail visualization
- **Space Weather Monitor** — Solar flare and geomagnetic storm activity from NASA DONKI
- **Mars Rover Gallery** — Browse photos from the Curiosity rover with lightbox viewer

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| APIs | NASA Open APIs, Open Notify |
| Fonts | Geist Sans & Mono |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/anylabs/any3.git
cd any3
npm install
```

### Environment Variables

Create a `.env.local` file:

```env
NASA_API_KEY=DEMO_KEY
```

> `DEMO_KEY` works but has rate limits (30 req/hour). Get a free key at [api.nasa.gov](https://api.nasa.gov/) for 1,000 req/hour.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Architecture

```
src/
├── app/
│   ├── api/          # API route proxies (hides NASA API key, handles CORS)
│   │   ├── apod/     # Astronomy Picture of the Day
│   │   ├── iss/      # ISS real-time position
│   │   ├── mars/     # Mars rover photos
│   │   ├── neo/      # Near-Earth Objects
│   │   └── space-weather/  # DONKI notifications
│   ├── globals.css   # Space-themed dark styles
│   ├── layout.tsx    # Root layout with metadata
│   └── page.tsx      # Dashboard page (bento grid)
├── components/       # Client components
│   ├── ApodCard.tsx
│   ├── AsteroidTracker.tsx
│   ├── GlassCard.tsx       # Reusable glassmorphism card
│   ├── Header.tsx
│   ├── ISSTracker.tsx
│   ├── MarsGallery.tsx
│   └── SpaceWeather.tsx
└── lib/
    ├── nasa.ts       # NASA API client (server-side)
    ├── types.ts       # TypeScript interfaces
    └── utils.ts       # Formatting helpers
```

### Data Flow

1. **API Routes** act as server-side proxies to NASA APIs, keeping the API key secure
2. **Server-side caching** via Next.js `revalidate` (1 hour for most, 24 hours for Mars photos)
3. **Client components** fetch from internal API routes and manage their own loading states
4. **ISS Tracker** uses `force-dynamic` with 5-second client polling for real-time updates

## APIs Used

| API | Source | Purpose |
|-----|--------|---------|
| [APOD](https://api.nasa.gov/#apod) | NASA | Daily space image |
| [NeoWs](https://api.nasa.gov/#NeoWs) | NASA | Asteroid tracking |
| [Mars Rover Photos](https://api.nasa.gov/#MarsPhotos) | NASA | Curiosity images |
| [DONKI](https://api.nasa.gov/#DONKI) | NASA | Space weather events |
| [ISS Location](http://open-notify.org/Open-Notify-API/ISS-Location-Now/) | Open Notify | Real-time ISS position |

## License

MIT
