# Masoom Medicos

Pakistan's premier medical education platform built with Next.js 15 and Supabase.

## Tech Stack

- **Next.js 15** (App Router)
- **Supabase** — Auth, Database, Storage
- **TypeScript**, **Tailwind CSS**, **Shadcn UI**
- **Framer Motion**, **Recharts**, **Zustand**, **React Hook Form**, **Zod**

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and add your Supabase credentials from  
[Supabase Dashboard → Settings → API](https://supabase.com/dashboard/project/_/settings/api):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
```

### 3. Create database tables

Open **Supabase Dashboard → SQL Editor**, paste and run the contents of:

```
supabase/schema.sql
```

### 4. Verify connection

```bash
npm run db:verify
```

### 5. Start development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase Tables

| Table | Purpose |
|-------|---------|
| `profiles` | Student profile data (linked to `auth.users`) |
| `testimonials` | Student testimonials |
| `contact_messages` | Contact form submissions |
| `avatars` (storage) | Profile picture uploads |

## Authentication

- **Register** at `/register` — creates Supabase Auth user + profile
- **Login** at `/login` — email/password via Supabase Auth
- **Student Portal** at `/student-portal` — protected route

> If email confirmation is enabled in Supabase, new users must verify email before logging in.  
> Disable it for development: **Authentication → Providers → Email → Confirm email**.

### Branded verification emails

Masoom Medicos branded templates live in `supabase/email-templates/`. Apply them once:

```bash
npm run email:build
```

Then follow **`supabase/email-templates/README.md`** to paste templates in Supabase Dashboard and set sender name to **Masoom Medicos** (Custom SMTP).

## Deploy on Vercel

1. Push to GitHub and import in Vercel
2. Add the three Supabase environment variables
3. Run `supabase/schema.sql` in your Supabase project (one time)
