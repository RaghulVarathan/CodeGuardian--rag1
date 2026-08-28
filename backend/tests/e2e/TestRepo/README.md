# DevFolio — 3D Interactive Portfolio

A premium, production-ready 3D animated portfolio built with Next.js, React Three Fiber, and Framer Motion.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| 3D Engine | React Three Fiber + Three.js |
| 3D Helpers | Drei |
| Animation | Framer Motion |
| State | Zustand |
| Backend | Supabase (Auth + DB) |
| Deployment | Vercel + GitHub Actions |

## Features

- **Fullscreen WebGL canvas** — persistent 3D background across all sections
- **Mouse parallax** — camera shifts with cursor movement
- **Scroll-driven camera** — each section transitions the 3D camera to a new position
- **Interactive project cards** — 3D floating cards with hover glow and click-to-modal
- **Skill orbit system** — animated 3D orbital graph of skills with hover tooltips
- **Particle field** — 800-particle colored background
- **Contact form** → stored in Supabase
- **Analytics** — page views and events tracked in Supabase
- **60 FPS** — AdaptiveDpr + performance tuning

## Project Structure

```
portfolio-3d/
├── app/
│   ├── api/
│   │   ├── contact/route.ts      # Contact form API
│   │   └── analytics/route.ts    # Analytics API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main page (client)
├── components/
│   ├── 3d/
│   │   ├── CameraRig.tsx         # Scroll-driven camera
│   │   ├── FloatingGeometry.tsx  # Hero floating objects
│   │   ├── HeroScene.tsx         # Main 3D scene
│   │   ├── MainCanvas.tsx        # Root WebGL canvas
│   │   ├── ParticleField.tsx     # Background particles
│   │   ├── ProjectCard3D.tsx     # Interactive project cards
│   │   ├── ProjectsScene.tsx     # Projects 3D scene
│   │   ├── SkillOrbit.tsx        # Orbital skill graph
│   │   └── SkillsScene.tsx       # Skills 3D scene
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroOverlay.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   └── ui/
│       ├── ContactModal.tsx
│       ├── Loader.tsx
│       ├── Navbar.tsx
│       ├── ProjectModal.tsx
│       └── ScrollIndicator.tsx
├── hooks/
│   ├── useMouseTracker.ts
│   └── useScrollProgress.ts
├── lib/
│   ├── data.ts                   # Projects + skills data
│   └── supabase.ts               # Supabase client
├── store/
│   └── useStore.ts               # Zustand global state
├── supabase/
│   └── schema.sql                # DB schema + RLS policies
├── types/
│   └── index.ts
└── .github/workflows/ci.yml      # GitHub Actions CI/CD
```

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo>
cd portfolio-3d
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Copy your project URL and anon key

### 3. Configure environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run locally

```bash
npm run dev
# Open http://localhost:3000
```

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### GitHub Actions CI/CD

Add these secrets to your GitHub repo:

| Secret | Description |
|--------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `VERCEL_TOKEN` | Vercel API token |

The pipeline runs: **lint → type-check → build → deploy** on every push to `main`.

## Customization

### Update your info

Edit `lib/data.ts` to change projects and skills.

### Change colors

The palette uses Tailwind + inline colors. Primary accent is `indigo-500` (`#6366f1`).

### Add sections

1. Create a component in `components/sections/`
2. Add a camera state in `components/3d/CameraRig.tsx`
3. Add a dot in `components/ui/ScrollIndicator.tsx`
4. Import in `app/page.tsx`

## Performance

- `AdaptiveDpr` — reduces pixel ratio under load
- `AdaptiveEvents` — pauses events when not needed
- `Suspense` — lazy loads 3D assets
- Dynamic import for the canvas — no SSR overhead
- `dpr={[1, 2]}` — caps at 2x for retina without overdraw
