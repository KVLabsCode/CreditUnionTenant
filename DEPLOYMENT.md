# Deployment Guide for Vercel

## Prerequisites

1. A [Vercel](https://vercel.com) account
2. A [Supabase](https://supabase.com) account (for authentication and database)
3. (Optional) A Google Maps API key for the business directory map

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New" → "Project"
4. Import your repository
5. Configure environment variables (see below)
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

## Environment Variables

You need to set these environment variables in your Vercel project settings:

### Required for Authentication:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**How to get Supabase credentials:**
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project (or create a new one)
3. Go to Settings → API
4. Copy the "Project URL" and "anon/public" key

### Optional for Google Maps:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

**How to get Google Maps API key:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Maps JavaScript API"
4. Create credentials → API Key
5. Restrict the key to your domain for security

## Setting Environment Variables in Vercel

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Environment Variables"
3. Add each variable:
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: Your Supabase URL
   - Environment: Production, Preview, Development (select all)
4. Click "Save"
5. Repeat for all environment variables

## Database Setup (Supabase)

After deploying, you need to set up your database:

1. Go to your Supabase project
2. Go to "SQL Editor"
3. Run the migration file from `supabase/migrations/001_initial_schema.sql`
4. This will create all necessary tables and policies

## Post-Deployment Checklist

- [ ] Environment variables are set in Vercel
- [ ] Supabase database migration has been run
- [ ] Test authentication (sign up/login)
- [ ] Test business directory functionality
- [ ] (Optional) Google Maps is working if API key is set
- [ ] Check all pages load correctly

## Troubleshooting

### Build Fails
- Check that all environment variables are set
- Review build logs in Vercel dashboard
- Ensure `npm run build` works locally

### Authentication Not Working
- Verify Supabase URL and anon key are correct
- Check that database migration has been run
- Verify RLS policies are enabled in Supabase

### Map Not Loading
- Check Google Maps API key is set
- Verify API key has Maps JavaScript API enabled
- Check browser console for errors

## Custom Domain

To add a custom domain:

1. Go to your project in Vercel
2. Click "Settings" → "Domains"
3. Add your domain
4. Update your DNS records as instructed by Vercel

## Continuous Deployment

Once connected to Git, Vercel will automatically:
- Deploy on every push to main branch (production)
- Create preview deployments for pull requests
- Run builds and tests before deploying

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)

