import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TEST_FILE = path.join(__dirname, 'test-orders.xlsx');
const API_URL = 'http://localhost:3000';

async function runTests() {
  console.log('🧪 Starting Excel Import Tests\n');
  
  try {
    // Test 1: Download template
    console.log('Test 1: Download Excel Template');
    console.log('─'.repeat(50));
    const templateRes = await fetch(`${API_URL}/excel/template`);
    if (templateRes.ok) {
      console.log('✅ Template endpoint working');
      const buffer = await templateRes.buffer();
      console.log(`   File size: ${(buffer.length / 1024).toFixed(2)} KB\n`);
    } else {
      console.log('❌ Template endpoint failed\n');
    }

    // Test 2: Import Excel file
    console.log('Test 2: Import Orders from Excel');
    console.log('─'.repeat(50));
    
    if (!fs.existsSync(TEST_FILE)) {
      console.log(`❌ Test file not found: ${TEST_FILE}`);
      console.log('   Run: node scripts/create-test-excel.mjs\n');
      return;
    }

    const form = new FormData();
    form.append('file', fs.createReadStream(TEST_FILE));

    const importRes = await fetch(`${API_URL}/excel/import`, {
      method: 'POST',
      body: form
    });

    const importData = await importRes.json();
    
    if (importRes.ok) {
      console.log('✅ Import endpoint working');
      console.log(`   Status: ${importData.message}`);
      console.log(`   Total rows: ${importData.data.total}`);
      console.log(`   Successful: ${importData.data.successful.length}`);
      console.log(`   Failed: ${importData.data.failed.length}\n`);

      if (importData.data.successful.length > 0) {
        console.log('📋 Successful Imports (Sample):');
        importData.data.successful.slice(0, 2).forEach(item => {
          console.log(`   Row ${item.rowNumber}: Order #${item.orderId} - ${item.data.customer_name}`);
        });
        console.log();
      }

      if (importData.data.failed.length > 0) {
        console.log('⚠️  Failed Imports:');
        importData.data.failed.forEach(item => {
          console.log(`   Row ${item.rowNumber}: ${item.reason}`);
        });
        console.log();
      }
    } else {
      console.log('❌ Import endpoint failed');
      console.log(`   Error: ${importData.message}\n`);
    }

    // Test 3: Verify imported orders
    console.log('Test 3: Verify Orders in Database');
    console.log('─'.repeat(50));
    const ordersRes = await fetch(`${API_URL}/orders`);
    const ordersData = await ordersRes.json();

    if (ordersRes.ok) {
      console.log('✅ Orders endpoint working');
      console.log(`   Total orders in database: ${ordersData.data.length}`);
      
      if (ordersData.data.length > 0) {
        console.log('\n   Recent orders (Sample):');
        ordersData.data.slice(0, 3).forEach(order => {
          console.log(`   #${order.id}: ${order.customer_name} (${order.city})`);
        });
      }
      console.log();
    } else {
      console.log('❌ Orders endpoint failed\n');
    }

    console.log('✅ All tests completed!\n');
    console.log('📝 Next steps:');
    console.log('   1. Check the database for imported orders');
    console.log('   2. Try importing again with the same file');
    console.log('   3. Create a file with validation errors to test error handling');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running:');
    console.log('   npm run dev');
  }
}

runTests();