const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// Read the Excel file
const workbook = XLSX.readFile(path.join(__dirname, '..', 'Asset Map.xlsx'));

// Get the first sheet
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

// Convert to JSON
const jsonData = XLSX.utils.sheet_to_json(sheet);

console.log('Total rows:', jsonData.length);
console.log('\nFirst few rows:');
console.log(JSON.stringify(jsonData.slice(0, 5), null, 2));

console.log('\nColumn names:');
if (jsonData.length > 0) {
  console.log(Object.keys(jsonData[0]));
}

// Save to a file for inspection
fs.writeFileSync(
  path.join(__dirname, 'extracted-data.json'),
  JSON.stringify(jsonData, null, 2)
);

console.log('\nData saved to scripts/extracted-data.json');


