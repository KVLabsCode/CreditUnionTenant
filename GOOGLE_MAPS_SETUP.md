# Google Maps API Setup

To enable the interactive map on the Loughrea Business Directory website, you need to set up a Google Maps API key.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Name it something like "Loughrea Website"

## Step 2: Enable Required APIs

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for and enable the following APIs:
   - **Maps JavaScript API** (required)
   - **Places API** (optional, for enhanced features)

## Step 3: Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key
4. (Recommended) Click "Restrict Key" to add security:
   - Under "Application restrictions", select "HTTP referrers"
   - Add your website domains:
     - `localhost:3000` (for development)
     - `yourdomain.com` (for production)
   - Under "API restrictions", select "Restrict key"
   - Choose only the APIs you enabled (Maps JavaScript API)

## Step 4: Add API Key to Your Project

1. Create a file named `.env.local` in the root directory of your project
2. Add the following line:
   ```
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```
3. Replace `your_api_key_here` with your actual API key
4. Save the file

## Step 5: Restart Development Server

If the development server is running, restart it:
```bash
npm run dev
```

## Pricing

Google Maps offers a free tier with $200 of monthly usage credit. For a small local business directory website, you should stay well within the free tier limits.

## Troubleshooting

If the map doesn't appear:
1. Check that your API key is correctly set in `.env.local`
2. Verify the APIs are enabled in Google Cloud Console
3. Check the browser console for error messages
4. Ensure your domain is listed in the API key restrictions

## Alternative: Static Map View

If you prefer not to use Google Maps API, you can:
1. Use the list view exclusively (already implemented)
2. Use a free alternative like OpenStreetMap with Leaflet (library already installed)


