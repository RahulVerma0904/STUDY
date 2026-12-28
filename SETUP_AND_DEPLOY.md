# StudySetu - 9th & 10th: Beginner Setup & Deployment Guide

Follow these steps to connect your free Supabase database, create your admin account, and publish your website on Vercel for free.

---

## Step 1: Create Your Free Supabase Project
1. Go to [supabase.com](https://supabase.com) and click **Start your project** (sign in with GitHub).
2. Click **New Project**, choose your organization, and enter:
   - **Name:** `studysetu`
   - **Database Password:** (save this somewhere safe)
   - **Region:** Pick the closest region (e.g., **Mumbai** for India).
3. Click **Create new project** and wait ~2 minutes for it to finish setting up.

---

## Step 2: Create the Database Tables, Storage & Security Rules
1. In your Supabase project sidebar, click **SQL Editor** → **New query**.
2. Open the file `supabase/schema.sql` from this project, copy everything inside it, paste it into the Supabase SQL Editor, and click **Run**.
   - This creates your `subjects`, `chapters`, `materials`, and `roadmap_steps` tables, creates the `study-materials` PDF storage bucket, and turns on **Row Level Security (RLS)** so students can only read, and only you (the admin) can upload, edit, or delete.
3. *(Optional)* To add starter Class 9 & 10 subjects and chapters right away, open `supabase/seed.sql`, paste it into a new SQL query, and click **Run**.

---

## Step 3: Create Your Admin Account & Block Public Sign-Ups
1. In Supabase sidebar, go to **Authentication** → **Providers** → **Email** (or **Sign In / Providers**).
2. Turn **OFF** **"Allow new users to sign up"** (or disable sign-ups under Auth Settings) and click **Save**.
   - This ensures nobody else can ever create an account on your site.
3. Now go to **Authentication** → **Users** → click **Add user** → **Create new user**.
4. Enter your admin **Email** and a strong **Password**, keep **Auto Confirm User** checked, and click **Create user**.

---

## Step 4: Copy Your Supabase Keys
1. In Supabase sidebar, go to **Project Settings** (gear icon) → **API** (or **Data API** / **API Keys**).
2. Copy:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon / public key** (starts with `eyJ...` or `sb_publishable_...`)
   > **Important:** Never copy or use the `service_role` / secret key in frontend code.

3. If running locally on your computer, copy `.env.example` to `.env.local` and paste those two values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```

---

## Step 5: Publish Your Website on Vercel (Free Tier)
1. Push this project folder to a free **GitHub** repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New...** → **Project**.
3. Import your `studysetu` repository.
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon public key
5. Click **Deploy**. In ~1 minute, your live website URL (e.g., `https://studysetu.vercel.app`) will be ready!

---

## Step 6: Manage Everything From Your Phone
1. Open `https://your-site.vercel.app/admin` on your phone or computer.
2. Sign in with the admin email and password you created in Step 3.
3. Upload PDFs, edit or delete items, manage subjects/chapters, and build/reorder study roadmaps — changes appear immediately for all students!
