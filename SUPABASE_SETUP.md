# Supabase Setup Instructions

This guide will help you set up Supabase for authentication and database functionality.

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in the details:
   - **Name**: Loughrea Community
   - **Database Password**: Choose a strong password (save it securely)
   - **Region**: Choose the closest region to Ireland (e.g., EU West)
4. Click "Create new project" and wait for it to initialize (~2 minutes)

## Step 2: Get Your API Credentials

1. In your Supabase project dashboard, click on the "Settings" icon (gear) in the left sidebar
2. Click on "API" in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public** key (a long string starting with "eyJ...")

## Step 3: Add Credentials to Your Project

1. In your project root, edit the `.env.local` file (or create it if it doesn't exist)
2. Add these lines:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```
3. Replace the placeholder values with your actual Supabase credentials
4. Save the file

## Step 4: Run Database Migrations

1. In Supabase dashboard, go to "SQL Editor" (database icon in left sidebar)
2. Click "New query"
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Click "Run" to execute the migration
5. Repeat for `002_expanded_features.sql`

Alternatively, you can use the Supabase CLI:
```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref your_project_ref

# Run migrations
supabase db push
```

## Step 5: Configure Email Templates (Optional)

For a better user experience, customize the email templates:

1. Go to "Authentication" > "Email Templates" in Supabase dashboard
2. Customize the "Confirm signup" template
3. Customize the "Magic Link" template
4. Save changes

## Step 6: Test Your Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```

2. Visit http://localhost:3000
3. Click "Sign In" in the navigation
4. Click "Sign up" and create a test account
5. Check your email for confirmation link
6. After confirming, try logging in

## Troubleshooting

### "Invalid API Key" Error
- Double-check that you copied the correct anon key from Supabase
- Make sure there are no extra spaces in `.env.local`
- Restart your development server after changing `.env.local`

### Email Not Arriving
- Check your spam folder
- In Supabase dashboard, go to Authentication > Settings
- Verify "Enable email confirmations" is turned on
- For development, you can disable email confirmation temporarily

### Database Errors
- Make sure you ran all migration files
- Check the Supabase logs in Dashboard > Logs
- Verify Row Level Security (RLS) policies are set up correctly

## Security Best Practices

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use Row Level Security (RLS)** - Already set up in migrations
3. **Keep your database password secure**
4. **Regularly review user permissions**

## Database Structure

The migrations create these main tables:

- **profiles** - User profile information
- **organisations** - Local organizations and businesses
- **assets** - Community member skills and talents
- **projects** - Community projects and initiatives
- **events** - Community events and gatherings
- **stories** - Community stories and experiences

All tables have Row Level Security enabled to protect user data.

## Next Steps

Once Supabase is set up:

1. ✅ Sign up for a test account
2. ✅ Complete your profile
3. ✅ Try creating an organization, asset, project, event, or story
4. ✅ Invite other community members

Need help? Check the [Supabase Documentation](https://supabase.com/docs) or ask in their Discord community.


