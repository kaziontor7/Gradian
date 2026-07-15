# Gradian

High-Fidelity Education & Skill Roadmaps web application. Built using Next.js 16 (App Router), Better Auth, MongoDB, TailwindCSS, and Recharts.

## Core Features
- **Human-Graded Curricula**: Students submit projects which are manually evaluated by professional instructors.
- **Interactive Pathfinder**: A beautiful dynamic skill graph interface for course progression tracking.
- **Live Review Feed**: Real-time rotating feedback updates on the landing page.
- **Dynamic Dashboards**: Dedicated student and instructor portals.

## Tech Stack
- **Framework**: Next.js 16
- **Database**: MongoDB (via native client adapter)
- **Auth**: Better Auth (session cookie validated)
- **Styling**: Tailwind CSS & Vanilla CSS
- **Icons**: Lucide React
- **Data Visualization**: Recharts

## Getting Started

First, install dependencies:
```bash
npm install
```

Configure your environment variables in `.env.local`:
```env
MONGODB_URI=mongodb+srv://...
BETTER_AUTH_SECRET=your_32_character_secret
BETTER_AUTH_URL=http://localhost:3000
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.
