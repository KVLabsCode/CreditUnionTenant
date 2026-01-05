# Quick Start Guide

Get the Loughrea Business Directory running in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Google Maps (Optional but Recommended)

The map view requires a Google Maps API key. Don't worry - Google provides $200 of free usage per month, which is more than enough for a local directory site.

### Quick Setup:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Maps JavaScript API"
4. Create an API key
5. Create a file named `.env.local` in the project root:
   ```bash
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

For detailed instructions, see [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md)

**Note:** The site works without Google Maps - users can still browse businesses in list view!

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the Loughrea Business Directory homepage!

## Step 4: Update Business Data (Optional)

If you want to modify the business listings:

1. Edit the `Asset Map.xlsx` file
2. Run the data transformation script:
   ```bash
   npm run update-data
   ```
3. Refresh your browser to see the changes

## Troubleshooting

### Map Not Showing?

- Check that your Google Maps API key is in `.env.local`
- Make sure the "Maps JavaScript API" is enabled in Google Cloud Console
- Try restarting the development server

### Port Already in Use?

Run on a different port:
```bash
npm run dev -- -p 3001
```

### Data Not Updating?

After running `npm run update-data`, make sure to:
1. Refresh your browser (hard refresh: Ctrl+Shift+R or Cmd+Shift+R)
2. Check the console for any errors

## Next Steps

- **Customize Colors**: Edit the category colors in `scripts/transformData.js`
- **Add More Info**: Extend the Business interface in `data/businesses.ts` to include phone numbers, websites, etc.
- **Deploy**: Ready to go live? Check out [deployment options](https://nextjs.org/docs/app/building-your-application/deploying)

## Need Help?

Check out the full [README.md](./README.md) for more detailed information!


