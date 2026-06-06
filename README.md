# PaperPredict AI 🧠

An AI-powered CBSE Class 10 question paper prediction platform. Upload previous year papers, analyze patterns with statistical algorithms, and generate predicted question papers using Google Gemini AI.

## Features

- **PDF Upload & Extraction** — Drag-and-drop PDF upload with automatic question extraction
- **Statistical Analysis** — Chapter frequency, marks distribution, yearly trends
- **Prediction Engine** — Weighted scoring algorithm (frequency 50% + recency 30% + marks 20%)
- **AI Paper Generation** — Google Gemini generates complete CBSE-style predicted papers
- **Explainable AI** — Detailed reasoning for each chapter selection
- **PDF Export** — Download generated papers as PDF
- **Dark Mode** — Full dark/light theme support
- **Authentication** — Secure JWT-based auth with bcrypt password hashing

## Tech Stack

- **Frontend**: Next.js 16, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Next.js Server Actions, Route Handlers
- **Database**: PostgreSQL + Prisma ORM v7
- **Auth**: Custom JWT + bcrypt (no external auth dependency)
- **AI**: Google Gemini 1.5 Flash
- **Charts**: Recharts
- **PDF**: jsPDF

## Setup Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google Gemini API key

### 1. Clone and Install

```bash
git clone <repo-url>
cd paperpredictai
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:password@localhost:5432/paperpredictai"

# JWT secret (generate a random 32+ char string)
BETTER_AUTH_SECRET="your-super-secret-key-min-32-chars-here"

# Google Gemini API key (get from https://aistudio.google.com/)
GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Database Setup

```bash
# Push schema to database
npm run db:push

# (Optional) Seed with demo data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Demo Credentials (after seeding)

```
Email: demo@paperpredictai.com
Password: Demo@1234
```

## Database Commands

```bash
npm run db:push      # Push schema changes
npm run db:migrate   # Run migrations
npm run db:seed      # Seed demo data
npm run db:studio    # Open Prisma Studio
```

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Sign in/up pages
│   ├── dashboard/       # Protected dashboard pages
│   │   ├── upload/      # PDF upload
│   │   ├── analytics/   # Charts & analytics
│   │   ├── predict/     # Generate predictions
│   │   └── history/     # Prediction history
│   └── api/             # API routes
├── components/
│   ├── ui/              # Shadcn UI components
│   ├── charts/          # Recharts components
│   ├── forms/           # Form components
│   ├── layout/          # Layout components
│   └── prediction/      # Prediction viewer & explanation
├── lib/
│   ├── auth/            # Authentication (JWT + bcrypt)
│   ├── database/        # Prisma client
│   ├── gemini/          # Google Gemini integration
│   ├── pdf/             # PDF extraction engine
│   ├── prediction/      # Prediction algorithm
│   ├── actions/         # Server actions
│   └── validators/      # Zod schemas
└── types/               # TypeScript types
```

## Prediction Algorithm

```
predictionScore = (frequencyWeight × 0.5) + (recencyWeight × 0.3) + (marksWeight × 0.2)

Where:
- frequencyWeight: appearances / totalPapers (0-1)
- recencyWeight: 1 - yearsSinceLastAppearance / yearRange (0-1)
- marksWeight: avgMarks / 10 (0-1, normalized to max 10 marks)
```

## Deployment (Vercel)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

The app is production-ready and optimized for Vercel deployment.
