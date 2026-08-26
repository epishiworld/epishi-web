# EPISHI WORLD - Setup & Deployment Guide

## 1. Database Schema Deployment

The database schema needs to be deployed to Supabase before the app can run.

### Option A: Deploy via Supabase SQL Editor (Recommended)

1. Go to your Supabase project: https://app.supabase.com
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `supabase/migrations/001_schema.sql`
5. Paste into the SQL editor
6. Click **Run** (or press Cmd+Enter)
7. Once complete, create another query
8. Copy the contents of `supabase/migrations/002_seed.sql`
9. Paste and run

### Option B: Deploy via CLI

```bash
# Install Supabase CLI if you don't have it
npm install -g supabase

# Link your project
supabase link --project-ref voehmheliumumgyrgyjtq

# Deploy migrations
supabase db push
```

## 2. Environment Variables

The `.env.local` file already contains:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

These are configured and ready to use.

## 3. Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 4. Deployment to Vercel

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables (copy from `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click Deploy

## 5. Database Structure

The schema includes:

### Tables:
- **trips** (7 trips pre-loaded)
- **passengers** (with FOC flag)
- **payments** (multiple payments per passenger)
- **tasks** (with categories: Producto, Comercial, Operación)
- **merch_items** (merchandise tracking)
- **checklist_items** (27 items per trip, auto-created)

### SQL Views (auto-calculated):
- **trip_stats** - Passenger counts and revenue per trip
- **passenger_payment_status** - Payment status (pendiente/parcial/completo)
- **dashboard_overview** - Global KPIs

## 6. Data Access

Users can directly access and edit:
- Trip details (dates, prices, operators, etc.)
- Passenger lists with FOC flags
- Payment tracking (auto-calculates payment status)
- Tasks and deadlines
- Checklists (mark items as complete)

Changes sync in real-time across all browser sessions using Supabase Realtime.

## 7. Features Available

- ✅ Dashboard with global KPIs
- ✅ Trip list/grid view
- ✅ Trip detail pages with editable fields
- ✅ Passenger management
- ✅ Payment tracking
- ✅ Task management
- ✅ Checklists per trip
- ✅ Real-time multi-user synchronization
- ✅ No authentication (direct access)

## Troubleshooting

If the app shows "loading..." after deployment:
1. Check that the database migrations were deployed
2. Verify environment variables in Vercel match your Supabase project
3. Check browser console for errors (F12 → Console)
4. Check Supabase project logs for connection issues

Database connection errors usually mean:
- Migrations not deployed yet
- Environment variables incorrect
- Supabase project credentials expired
