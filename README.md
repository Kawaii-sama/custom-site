# AI47Labs — Website Redesign

A full redesign concept for [ai47labs.com](https://ai47labs.com), built as a real,
runnable **MERN-style monorepo** — a Next.js/TypeScript frontend talking to a
NestJS/TypeScript REST API — instead of a single static mockup.

Pastel, "cute AI robot" visual theme · dark mode · smooth scroll-reveal
animations · shadcn-style component structure · a real backend behind the
contact form and product catalog.

```
ai47labs-redesign/
├── frontend/     Next.js 14 (App Router) + TypeScript + Tailwind CSS
├── backend/      NestJS + TypeScript REST API
├── package.json  root scripts to run both together
└── README.md     you are here
```

---

## Why this structure

This mirrors the stack in the job description directly, so the same
architecture used here could extend to production:

| Job description ask                          | Where it shows up here |
|-----------------------------------------------|-------------------------|
| **React / Next.js** web ecosystem              | `frontend/` — App Router, server components for data-fetched sections (`ProductsSection`), client components for interactivity (`FaqSection`, `ContactSection`) |
| **Node.js + NestJS** RESTful APIs & microservices | `backend/` — modular `products` and `contact` features, each with its own controller/service/DTO/module |
| **TypeScript** everywhere                       | Both apps are 100% `.ts`/`.tsx`, with `class-validator` DTOs enforcing types at the API boundary too |
| **RESTful APIs**                                | `GET/POST/PATCH/DELETE /api/products`, `GET/POST /api/contact` |
| **Relational + non-relational DBs**             | Backend ships with an in-memory store (zero setup to run) with a documented, drop-in path to MongoDB via `@nestjs/mongoose` (already a dependency) — see `products.service.ts` |
| **React Native** (mobile)                       | The API is UI-agnostic REST/JSON, so a React Native app would consume the exact same `/api/products` and `/api/contact` endpoints — no backend changes needed |
| **Clean, ownable code, frontend to backend**    | Each feature (products, contact) owns its full vertical slice: entity → DTO → service → controller → module |

---

## Frontend (`/frontend`)

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS ·
shadcn/ui conventions · lucide-react icons

```
frontend/
├── app/
│   ├── layout.tsx        Root layout, fonts, dark-mode flash prevention
│   ├── page.tsx           Assembles every section for the home page
│   └── globals.css        Tailwind layers + base styles
├── components/
│   ├── ui/                shadcn-style primitives (copy-paste, no npm package)
│   │   ├── spotlight-card.tsx   GlowCard — the pointer-tracking glow card
│   │   └── button.tsx
│   ├── sections/          One file per page section (Navbar, Hero, Footer…)
│   ├── Reveal.tsx          Shared scroll-reveal wrapper (IntersectionObserver)
│   └── ThemeToggle.tsx     Light/dark toggle (persists to localStorage)
├── lib/
│   ├── api.ts              Typed fetch client for the NestJS backend
│   ├── products.ts         Local fallback data (used if the API is offline)
│   └── utils.ts             cn() class-merging helper shadcn components expect
├── public/
│   └── logo.png             Your uploaded AI47Labs mark
├── components.json          shadcn CLI config (so `npx shadcn add …` works)
├── tailwind.config.ts        Pastel color tokens + custom animation keyframes
└── .env.example
```

### The pastel "cute robot" theme
- **Palette:** lavender/periwinkle, mint, and blush-pink — defined once as
  Tailwind tokens (`lavender-*`, `mint-*`, `blush-*`) in `tailwind.config.ts`,
  so every component pulls from the same source of truth in both light and
  dark mode.
- **Background:** `components/sections/RobotBackground.tsx` renders small
  SVG robot characters that drift and bob slowly (`animate-floaty`,
  `animate-drift`), plus two dashed orbit rings — all pure SVG/CSS, no image
  assets to source, and disabled automatically for users with
  `prefers-reduced-motion` set.
- **GlowCard:** the spotlight-card component you provided is integrated at
  `components/ui/spotlight-card.tsx` exactly per shadcn convention (drop-in
  file, not a package), extended with `purple` / `mint` / `pink` glow colors
  to match the palette, and used for every product card.

### Running it

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
# → http://localhost:3000
```

If `components.json` and Tailwind/TypeScript weren't already set up in a
real project, you'd bootstrap them first with:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app
npx shadcn@latest init
```

`npx shadcn@latest init` is what creates `components.json` and the
`components/ui` folder used above — that folder matters because it's the
convention every shadcn component (and this GlowCard) expects to live in;
keeping it there means future `npx shadcn add <component>` calls, imports
like `@/components/ui/button`, and any teammate opening the repo all agree
on where UI primitives live.

---

## Backend (`/backend`)

**Stack:** NestJS 10 · TypeScript · class-validator · (Mongoose ready, not required to run)

```
backend/
├── src/
│   ├── main.ts                   Bootstrap: /api prefix, CORS, validation, filters
│   ├── app.module.ts               Wires feature modules together
│   ├── common/
│   │   └── filters/http-exception.filter.ts   Consistent JSON error shape
│   ├── products/
│   │   ├── entities/product.entity.ts
│   │   ├── dto/create-product.dto.ts
│   │   ├── dto/update-product.dto.ts
│   │   ├── products.service.ts     Data layer (in-memory, MongoDB-ready)
│   │   ├── products.controller.ts  REST routes
│   │   └── products.module.ts
│   └── contact/
│       ├── entities/contact.entity.ts
│       ├── dto/create-contact.dto.ts
│       ├── contact.service.ts
│       ├── contact.controller.ts
│       └── contact.module.ts
└── .env.example
```

### API reference

| Method | Route              | Description                          |
|--------|---------------------|----------------------------------------|
| GET    | `/api/products`      | List all products                     |
| GET    | `/api/products/:id`  | Get one product (by id or slug)       |
| POST   | `/api/products`      | Create a product                      |
| PATCH  | `/api/products/:id`  | Update a product                      |
| DELETE | `/api/products/:id`  | Delete a product                      |
| POST   | `/api/contact`        | Submit the contact form               |
| GET    | `/api/contact`        | List submitted messages (admin use)   |

Every write route is guarded by a `class-validator` DTO — bad payloads never
reach the service layer, and every thrown error comes back as the same
`{ statusCode, message, path, timestamp }` shape via the global exception
filter.

### Why in-memory data, and how to swap in a real database

The `ProductsService`/`ContactService` hold data in a plain array so the
whole project runs with **zero external setup** — no database to install
just to see the site work. Swapping in MongoDB (non-relational, per the job
description) is a contained change:

1. `@nestjs/mongoose` and `mongoose` are already in `package.json`.
2. Add a `@Schema()` class next to each `entity.ts`.
3. Replace the in-memory array in the service with an injected
   `Model<Product>` (`@InjectModel(Product.name) private model: Model<Product>`).
4. Controllers, DTOs, and the frontend don't change at all — they only
   know about the service's public methods.

The same pattern applies for a relational store (PostgreSQL via
`@nestjs/typeorm`) for anything more transactional, like leads or accounts —
exactly the "relational + non-relational" split called out in the JD.

### Running it

```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
# → http://localhost:4000/api
```

---

## Running both together

From the repo root:

```bash
npm run install:all   # installs frontend + backend deps
npm run dev            # runs both dev servers concurrently
```

Frontend → `http://localhost:3000`
Backend  → `http://localhost:4000/api`

If the backend isn't running, the products section quietly falls back to
local data (`lib/products.ts`) so the frontend still renders correctly —
useful for a quick visual preview without spinning up the API.

---

## Notes for the interview

- Every section from the original site is preserved: Vision, Integrations,
  all 5 products, the "helping you focus" chips, blog posts, FAQ, contact
  details (both offices), and the full footer sitemap.
- The **Architecture** section on the page itself explains this exact stack
  choice to a non-technical visitor — useful shorthand if you want to walk
  through it live.
- Everything here is genuinely runnable, not just a visual mockup — a good
  way to show you can own a feature "from frontend to backend," per the
  role's key responsibility.
