# Automotive Dealership & Marketplace Platform

Full-stack React + Vite + Tailwind CSS + Supabase automotive dealership and marketplace application.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router DOM
- **Typography & Animations**: Manrope + Inter (`@fontsource`), React Bits (`SplitText`, `BlurText`, `GradientText`, `CountUp`, `ScrollReveal`), Framer Motion, GSAP
- **Forms & Validation**: React Hook Form + Zod
- **Charts & Icons**: Recharts, Lucide React
- **Backend & Database**: Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Deployment**: Vercel (`vercel.json` SPA rewrites included)

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your Supabase project URL and anonymous key:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   *(Never expose your Supabase `service_role` key in frontend code.)*

3. **Run Supabase migrations & seed**:
   In your Supabase SQL Editor (or via Supabase CLI):
   - Run `supabase/migrations/001_initial_schema.sql` (creates all tables, triggers, RLS policies, and storage buckets `car-images` and `seller-submissions`).
   - Run `supabase/seed.sql` to populate the 12 demonstration vehicles.
   - To promote a registered user to admin, run in SQL Editor:
     ```sql
     UPDATE public.profiles SET role = 'admin' WHERE email = 'your-admin@example.com';
     ```

4. **Development & Production Build**:
   ```bash
   npm run dev
   npm run build
   ```
