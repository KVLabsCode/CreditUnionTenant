# Loughrea Community Platform

A comprehensive community platform for Loughrea, County Galway, built on Asset-Based Community Development (ABCD) principles. This single-tenant platform enables residents to discover local businesses, share community assets, collaborate on projects, organize events, and build stronger connections.

## ✨ Features

### 🗺️ Business Directory
- Interactive Google Maps with 340+ local businesses
- 8 categories: Schools, Churches, Clinics, Libraries, Recreation Centers, Social Clubs, Tourist Attractions, Institutions
- Advanced search and category filtering
- Toggle between map and list views
- **No login required**

### 🎁 Community Assets
- Share skills, talents, and resources
- Discover what community members can offer
- Based on ABCD principles
- **Login required to create**

### 🚀 Community Projects
- Collaborative initiatives to improve Loughrea
- Connect people around shared interests
- Track project progress and goals
- **Login required to create**

### 📅 Community Events
- Discover and create local gatherings
- RSVP to events
- Connect with neighbors face-to-face
- **Login required to create**

### 📖 Community Stories
- Share experiences and celebrate successes
- Learn from each other
- Build empathy and understanding
- **Login required to create**

### 🏢 Organizations
- Directory of local organizations
- Add businesses, charities, clubs, etc.
- Contact information and details
- **Login required to create**

### 👤 User Profiles
- Manage your contributions
- Track your assets, projects, events, and stories
- **Login required**

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm
- Supabase account (free)
- Google Maps API key (optional)

### Installation

1. **Clone and install:**
   ```bash
   git clone <repository-url>
   cd NathanWebsite
   npm install
   ```

2. **Set up environment variables:**
   
   Create `.env.local` in the project root:
   ```
   # Supabase (required for login/creating content)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Google Maps (optional, for business directory map)
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
   ```

3. **Set up Supabase:**
   
   See [SETUP_COMPLETE_GUIDE.md](./SETUP_COMPLETE_GUIDE.md) for detailed instructions.
   
   Quick version:
   - Create Supabase project
   - Copy API credentials to `.env.local`
   - Run migration: `supabase/migrations/001_initial_schema.sql`

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 📚 Documentation

- **[SETUP_COMPLETE_GUIDE.md](./SETUP_COMPLETE_GUIDE.md)** - Complete setup walkthrough (20-30 min)
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Detailed Supabase instructions
- **[GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md)** - Google Maps API setup
- **[WEBSITE_OVERVIEW.md](./WEBSITE_OVERVIEW.md)** - Platform overview

## 🏗️ Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Supabase** - Authentication & Database
- **Google Maps API** - Interactive maps
- **xlsx** - Excel parsing for business data

## 📁 Project Structure

```
NathanWebsite/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout with navigation
│   ├── businesses/           # Business directory page
│   ├── assets/               # Community assets
│   ├── projects/             # Projects
│   ├── events/               # Events
│   ├── stories/              # Stories
│   ├── organisations/        # Organizations
│   ├── profile/              # User profile
│   └── auth/                 # Login/signup
├── components/
│   ├── Navigation.tsx        # Top navigation bar
│   ├── BusinessMap.tsx       # Google Maps component
│   └── BusinessList.tsx      # Search & filter component
├── lib/
│   └── supabase/             # Supabase clients
├── data/
│   └── businesses.ts         # Business data (auto-generated)
├── supabase/
│   └── migrations/           # Database schema
└── scripts/
    ├── extractExcelData.js   # Excel parser
    └── transformData.js      # Data transformer
```

## 🗄️ Database Schema

The platform uses Supabase with the following tables:

- **profiles** - User profile information
- **organisations** - Local organizations and businesses
- **assets** - Community member skills and talents
- **projects** - Community projects and initiatives
- **events** - Community events and gatherings
- **stories** - Community stories and experiences

All tables have Row Level Security (RLS) enabled.

## 🔐 Authentication

- Email/password authentication via Supabase
- Email verification required
- Secure session management
- Row-level security on all data

## 🎨 Customization

### Update Business Data

1. Edit `Asset Map.xlsx`
2. Run: `npm run update-data`
3. Refresh browser

### Change Category Colors

Edit `scripts/transformData.js`:
```javascript
const categoryConfig = {
  'Schools': { icon: '🏫', color: '#3B82F6' },
  // Modify colors here
};
```

### Modify Navigation

Edit `components/Navigation.tsx` to add/remove menu items.

## 🌐 Deployment

### Vercel (Recommended)

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for complete deployment instructions.

**Quick steps:**
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables (Supabase URL, Anon Key, Google Maps API Key)
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted with Docker

**Build command:** `npm run build`  
**Output directory:** `.next`

## 🔒 Security

- ✅ Row Level Security (RLS) on all tables
- ✅ Users can only edit their own content
- ✅ Environment variables for sensitive data
- ✅ Supabase handles auth securely
- ✅ HTTPS in production

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

- Check [SETUP_COMPLETE_GUIDE.md](./SETUP_COMPLETE_GUIDE.md) for troubleshooting
- Review [Supabase Docs](https://supabase.com/docs)
- Check [Next.js Docs](https://nextjs.org/docs)

## 🎯 Roadmap

- [ ] User profile customization
- [ ] Project collaboration tools
- [ ] Event RSVP system
- [ ] Asset matching algorithm
- [ ] Image uploads for content
- [ ] Real geocoding for businesses
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Social sharing features

---

Built with ❤️ for the Loughrea community using Asset-Based Community Development principles.
