# Complete Setup Guide - Loughrea Community Platform

This guide will walk you through setting up the complete platform with authentication and database functionality.

## Prerequisites

- Node.js 18+ installed
- npm package manager
- A Supabase account (free tier is fine)
- A Google Maps API key (optional, for business directory map)

## Part 1: Basic Setup (5 minutes)

### 1. Install Dependencies

```bash
cd NathanWebsite
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the project root with the following:

```
# Supabase (required for login/creating content)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Google Maps (optional, for business directory map)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## Part 2: Supabase Setup (10 minutes)

### 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or login
3. Click "New Project"
4. Fill in:
   - Name: **Loughrea Community**
   - Database Password: (choose a strong password)
   - Region: **EU West** (closest to Ireland)
5. Click "Create new project"
6. Wait ~2 minutes for initialization

### 2. Get API Credentials

1. In your project dashboard, click **Settings** (gear icon)
2. Click **API**
3. Copy these values:
   - **Project URL** → This is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Add them to your `.env.local` file

### 3. Run Database Migration

1. In Supabase dashboard, click **SQL Editor** (database icon)
2. Click **New query**
3. Open `supabase/migrations/001_initial_schema.sql` from your project
4. Copy the entire contents
5. Paste into the SQL Editor
6. Click **Run** (or press Ctrl/Cmd + Enter)
7. You should see "Success. No rows returned"

This creates all the necessary tables:
- ✅ profiles
- ✅ organisations
- ✅ assets
- ✅ projects
- ✅ events
- ✅ stories

### 4. Verify Setup

1. In Supabase, click **Table Editor**
2. You should see all 6 tables listed
3. Each table should have Row Level Security (RLS) enabled (🔒 icon)

## Part 3: Google Maps Setup (Optional, 5 minutes)

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project: **Loughrea Website**
3. Enable **Maps JavaScript API**
4. Create an API key
5. Add to `.env.local` as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`

**Note:** Without Google Maps, the business directory still works in list view!

See `GOOGLE_MAPS_SETUP.md` for detailed instructions.

## Part 4: Start the Application

### 1. Start Development Server

```bash
npm run dev
```

### 2. Open in Browser

Visit [http://localhost:3000](http://localhost:3000)

## Part 5: Test Everything

### 1. Create an Account

1. Click **Sign In** in the navigation
2. Click **Sign up**
3. Enter your email and password
4. Check your email for confirmation link
5. Click the link to verify your account

### 2. Sign In

1. Return to the website
2. Click **Sign In**
3. Enter your credentials
4. You should be redirected to your profile page

### 3. Test Creating Content

From your profile page, try creating:

- ✅ **Organization** - Add a local business or group
- ✅ **Asset** - Share a skill or talent
- ✅ **Project** - Propose a community initiative
- ✅ **Event** - Create a community gathering
- ✅ **Story** - Share an experience

## What You Can Do Now

### For Visitors (No Login Required)

- 🗺️ Browse the **Business Directory** with 340+ listings
- 📖 Read community **Stories**
- 📅 View upcoming **Events**
- 🚀 See active **Projects**
- 🎁 Discover community **Assets**
- ℹ️ Learn about **ABCD** principles

### For Logged-In Users

- ✏️ Create and manage **Organizations**
- 🎁 Share your **Assets** (skills, talents, resources)
- 🚀 Start or join **Projects**
- 📅 Organize **Events**
- 📖 Write and publish **Stories**
- 👤 Manage your **Profile**

## Troubleshooting

### "Invalid API Key" Error

- Check `.env.local` has correct Supabase credentials
- No extra spaces in the values
- Restart dev server after changing `.env.local`

### Can't Create Content

- Make sure you're logged in (check for "Profile" in navigation)
- Verify database migration ran successfully
- Check Supabase logs: Dashboard → Logs

### Email Not Arriving

- Check spam folder
- In Supabase: Authentication → Settings
- For testing, you can disable email confirmation temporarily

### Map Not Showing

- Check Google Maps API key in `.env.local`
- Verify Maps JavaScript API is enabled in Google Cloud
- List view works without the API key!

## Next Steps

### Immediate

1. ✅ Set up Supabase
2. ✅ Create your account
3. ✅ Test creating content
4. ✅ Invite community members

### Optional Enhancements

1. **Customize Email Templates** - Supabase → Authentication → Email Templates
2. **Add Social Login** - Enable Google/Facebook login in Supabase
3. **Custom Domain** - Deploy and set up your own domain
4. **Geocoding** - Add real coordinates for businesses
5. **Image Uploads** - Enable Supabase Storage for photos

## File Structure

```
NathanWebsite/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout with nav
│   ├── businesses/                 # Business directory
│   ├── assets/                     # Community assets
│   ├── projects/                   # Projects
│   ├── events/                     # Events
│   ├── stories/                    # Stories
│   ├── organisations/              # Organizations
│   ├── profile/                    # User profile
│   └── auth/                       # Login/signup
├── components/
│   ├── Navigation.tsx              # Top navigation
│   ├── BusinessMap.tsx             # Google Maps
│   └── BusinessList.tsx            # Search & filters
├── lib/
│   └── supabase/                   # Supabase clients
├── data/
│   └── businesses.ts               # Business data
├── supabase/
│   └── migrations/                 # Database schema
└── .env.local                      # Your credentials (DO NOT COMMIT)
```

## Security Notes

- ✅ Row Level Security (RLS) enabled on all tables
- ✅ Users can only edit their own content
- ✅ `.env.local` is in `.gitignore`
- ✅ API keys are environment variables
- ✅ Supabase handles authentication securely

## Getting Help

- **Supabase Issues**: [Supabase Docs](https://supabase.com/docs) or [Discord](https://discord.supabase.com/)
- **Google Maps Issues**: [Google Maps Docs](https://developers.google.com/maps/documentation)
- **Next.js Issues**: [Next.js Docs](https://nextjs.org/docs)

## Success Checklist

- [ ] Dependencies installed
- [ ] `.env.local` created with Supabase credentials
- [ ] Database migration run successfully
- [ ] Development server running
- [ ] Test account created and verified
- [ ] Can log in successfully
- [ ] Can create an organization
- [ ] Can create an asset
- [ ] Can view business directory

Once all checkboxes are complete, your platform is fully operational! 🎉

---

**Estimated Total Setup Time**: 20-30 minutes

**Need help?** Check the troubleshooting section above or review the detailed guides:
- `SUPABASE_SETUP.md` - Detailed Supabase instructions
- `GOOGLE_MAPS_SETUP.md` - Detailed Google Maps instructions


