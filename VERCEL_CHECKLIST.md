# Vercel Deployment Checklist ✅

## Pre-Deployment

- [x] ✅ Build passes (`npm run build`) - No errors
- [x] ✅ Linting passes (`npm run lint`) - No warnings or errors
- [x] ✅ TypeScript compiles successfully
- [x] ✅ All pages generate correctly (19 routes)

## Required Environment Variables

Set these in your Vercel project settings:

### Supabase (Required for Authentication)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Google Maps (Optional - for Business Directory Map)
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Deployment Steps

### 1. Push to Git Repository
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 2. Deploy to Vercel

**Option A: Via Vercel Dashboard**
1. Go to https://vercel.com/new
2. Import your Git repository
3. Configure project:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Add environment variables (see above)
5. Click **Deploy**

**Option B: Via Vercel CLI**
```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 3. Set Up Supabase Database

After first deployment:
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the migration from `supabase/migrations/001_initial_schema.sql`
4. Verify tables are created

### 4. Test Your Deployment

- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Business directory displays (340+ businesses)
- [ ] Sign up/Login works
- [ ] Can create new content (requires login)
- [ ] All pages are accessible

## Post-Deployment Configuration

### Add Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as instructed

### Enable Preview Deployments
- Automatic for all branches
- Each PR gets a unique preview URL
- Perfect for testing before merging

### Monitor Performance
- Check Vercel Analytics
- Review build logs
- Monitor function execution times

## Troubleshooting

### Build Fails
- Check environment variables are set correctly
- Review build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`

### Authentication Issues
- Verify Supabase credentials
- Check database migration was run
- Confirm RLS policies are enabled

### Map Not Loading
- Verify Google Maps API key is set
- Check API key has "Maps JavaScript API" enabled
- Review browser console for errors

## Environment-Specific Settings

### Production
- All environment variables required
- HTTPS automatically enabled
- Automatic CDN distribution

### Preview (PR Deployments)
- Same environment variables as production
- Unique URL per deployment
- Perfect for testing

### Development
- Use `.env.local` for local development
- Run `npm run dev` for hot reload
- Test before pushing to Git

## Support Resources

- 📚 [Deployment Guide](./DEPLOYMENT.md) - Complete instructions
- 🔧 [Vercel Docs](https://vercel.com/docs)
- 🚀 [Next.js Deployment](https://nextjs.org/docs/deployment)
- 💾 [Supabase Docs](https://supabase.com/docs)

---

**Ready to Deploy!** 🚀

Your application is production-ready with:
- ✅ Zero build errors
- ✅ Zero linting errors
- ✅ Optimized production build
- ✅ 19 routes successfully generated
- ✅ Static optimization where possible

