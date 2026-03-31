This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

planora-frontend/
├── public/                     # Static assets (images, fonts, icons)
│   └── logo.png
├── src/
│   ├── app/                     # Next.js App Router (Next 13+)
│   │   ├── layout.tsx           # Main layout (header/footer)
│   │   ├── page.tsx             # Homepage
│   │   ├── login/
│   │   │   └── page.tsx         # Login page
│   │   ├── register/
│   │   │   └── page.tsx         # Register page
│   │   ├── dashboard/
│   │   │   └── page.tsx         # User Dashboard (protected)
│   │   └── profile/
│   │       └── page.tsx         # Profile page
│   ├── components/              # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── ProtectedRoute.tsx   # HOC for auth-protected pages
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts           # Auth state hook
│   │   └── useFetch.ts          # API calls helper
│   ├── context/                 # React context providers
│   │   └── AuthContext.tsx
│   ├── lib/                     # Utilities
│   │   ├── api.ts               # Axios or fetch API setup
│   │   └── cookies.ts
│   ├── styles/                  # Global styles / Tailwind or SCSS
│   │   ├── globals.css
│   │   └── tailwind.css
│   └── types/                   # TypeScript interfaces/types
│       └── index.ts
├── .env.local                   # API base URL, secrets
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
