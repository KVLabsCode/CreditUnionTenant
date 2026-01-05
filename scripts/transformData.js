const fs = require('fs');
const path = require('path');

// Read the extracted data
const rawData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'extracted-data.json'), 'utf8')
);

// Transform the data into a proper structure
const businesses = [];
let id = 1;

// Categories mapping
const categoryConfig = {
  'Schools': { icon: '🏫', color: '#3B82F6' },
  'Churches': { icon: '⛪', color: '#8B5CF6' },
  'Clinics': { icon: '🏥', color: '#EF4444' },
  'Library': { icon: '📚', color: '#10B981' },
  'Recreation Center': { icon: '🏋️', color: '#F59E0B' },
  'Social Club': { icon: '👥', color: '#EC4899' },
  'Tourist Attractions': { icon: '🏛️', color: '#14B8A6' },
  'Institutions': { icon: '🏢', color: '#6366F1' }
};

// Loughrea town center coordinates (we'll add slight offsets for different businesses)
const townCenter = { lat: 53.1973, lng: -8.5660 };

// Process each row
rawData.forEach((row, rowIndex) => {
  Object.keys(row).forEach(category => {
    const businessName = row[category];
    
    // Skip if empty, or if it's a category header row, or if category name starts with __EMPTY
    if (!businessName || 
        businessName.trim() === '' || 
        category.startsWith('__EMPTY') ||
        rowIndex === 0 ||
        businessName.toLowerCase().includes('shops') ||
        businessName.toLowerCase().includes('clubs') ||
        businessName.toLowerCase().includes('gyms') ||
        (businessName.length < 40 && businessName === category)) {
      return;
    }
    
    // Clean up the business name
    const cleanName = businessName.trim();
    
    // Add slight random offset to coordinates (within ~500m of town center)
    // This spreads the markers around the town
    const offset = () => (Math.random() - 0.5) * 0.01;
    
    businesses.push({
      id: id++,
      name: cleanName,
      category: category,
      icon: categoryConfig[category]?.icon || '📍',
      color: categoryConfig[category]?.color || '#6B7280',
      location: {
        lat: townCenter.lat + offset(),
        lng: townCenter.lng + offset()
      },
      address: `Loughrea, Co. Galway`,
      // You can add more fields later like phone, website, description, etc.
    });
  });
});

// Remove duplicates based on name
const uniqueBusinesses = Array.from(
  new Map(businesses.map(b => [b.name.toLowerCase(), b])).values()
);

console.log(`Processed ${uniqueBusinesses.length} unique businesses`);
console.log('\nCategories summary:');
const categoryCounts = {};
uniqueBusinesses.forEach(b => {
  categoryCounts[b.category] = (categoryCounts[b.category] || 0) + 1;
});
console.log(categoryCounts);

// Save to a TypeScript data file
const tsContent = `// Auto-generated from Asset Map.xlsx
// This file contains the business directory for Loughrea

export interface Business {
  id: number;
  name: string;
  category: string;
  icon: string;
  color: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
}

export const CATEGORIES = ${JSON.stringify(Object.keys(categoryConfig), null, 2)};

export const CATEGORY_CONFIG = ${JSON.stringify(categoryConfig, null, 2)};

export const businesses: Business[] = ${JSON.stringify(uniqueBusinesses, null, 2)};
`;

fs.writeFileSync(
  path.join(__dirname, '..', 'data', 'businesses.ts'),
  tsContent
);

console.log('\nData saved to data/businesses.ts');

