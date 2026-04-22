import XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Create a test Excel file
const testData = [
  {
    customer_name: 'Ahmed Hassan',
    phone: '966501234567',
    city: 'Riyadh',
    address: 'Al Nakheel District, Building 123',
    product_type: 'Window AC Unit',
    notes: 'Installation preferred on weekends'
  },
  {
    customer_name: 'Fatima Ali',
    phone: '966561234567',
    city: 'Jeddah',
    address: 'Al Balad, Near Al-Sharafa',
    product_type: 'Split AC System',
    notes: ''
  },
  {
    customer_name: 'Mohammed Khalil',
    phone: '966591234567',
    city: 'Dammam',
    address: 'Al Khobar Road, Villa No. 45',
    product_type: 'Central AC',
    notes: 'Morning appointment preferred'
  },
  {
    customer_name: 'Layla Omar',
    phone: '966501111111',
    city: 'Taif',
    address: 'Al Hada District',
    product_type: 'Window AC Unit',
    notes: 'Urgent - needs installation ASAP'
  },
  {
    customer_name: 'Hassan Ibrahim',
    phone: '966502222222',
    city: 'Medina',
    address: 'Al Ula Quarter',
    product_type: 'Split AC System',
    notes: 'Check electrical before installation'
  }
];

// Create workbook and worksheet
const ws = XLSX.utils.json_to_sheet(testData);
ws['!cols'] = [
  { wch: 20 },
  { wch: 15 },
  { wch: 15 },
  { wch: 30 },
  { wch: 18 },
  { wch: 25 }
];

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Orders');

// Save the file
const testFilePath = path.join(__dirname, 'test-orders.xlsx');
XLSX.writeFile(wb, testFilePath);

console.log(`✅ Test Excel file created: ${testFilePath}`);
console.log(`📊 Rows added: ${testData.length}`);
console.log('\nData preview:');
console.table(testData);