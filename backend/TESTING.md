# Excel Import Testing Guide

This guide explains how to test the Excel import feature.

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Set Up Database
Make sure PostgreSQL is running and create the database:

```bash
# Create database
createdb ac_installation_db

# Run schema
psql ac_installation_db < db/schema.sql
```

### 3. Configure Environment
Create `.env` file:
```
DATABASE_URL=postgresql://username:password@localhost:5432/ac_installation_db
PORT=3000
```

### 4. Start Server (in one terminal)
```bash
npm run dev
```

### 5. Run Tests (in another terminal)
```bash
# Create test Excel file
npm run test:create-excel

# Run import tests
npm run test:import

# Or run both at once
npm run test
```

## What the Tests Do

### Test 1: Create Test Excel File
- Creates a file: `scripts/test-orders.xlsx`
- Contains 5 sample orders with valid data
- Includes different cities and product types

### Test 2: Download Template
- Tests `/excel/template` endpoint
- Verifies template file can be downloaded
- Checks file size

### Test 3: Import Orders
- Uploads `test-orders.xlsx` to `/excel/import`
- Checks for successful imports
- Verifies all 5 rows are processed
- Displays any errors

### Test 4: Verify Database
- Tests `/orders` endpoint
- Confirms orders were inserted
- Shows sample orders from database

## Expected Output

```
🧪 Starting Excel Import Tests

Test 1: Download Excel Template
──────────────────────────────────────────────────
✅ Template endpoint working
   File size: XX.XX KB

Test 2: Import Orders from Excel
──────────────────────────────────────────────────
✅ Import endpoint working
   Status: Import completed: 5 succeeded, 0 failed
   Total rows: 5
   Successful: 5
   Failed: 0

📋 Successful Imports (Sample):
   Row 2: Order #1 - Ahmed Hassan
   Row 3: Order #2 - Fatima Ali

Test 3: Verify Orders in Database
──────────────────────────────────────────────────
✅ Orders endpoint working
   Total orders in database: 5

   Recent orders (Sample):
   #1: Ahmed Hassan (Riyadh)
   #2: Fatima Ali (Jeddah)
   #3: Mohammed Khalil (Dammam)

✅ All tests completed!
```

## Testing Edge Cases

### Test with Missing Required Field
1. Create Excel file with missing `customer_name` in a row
2. Run import
3. Expected: That row fails with "customer_name is required"

### Test with Invalid Phone
1. Create Excel file with `phone: "123"` (too short)
2. Run import
3. Expected: That row fails with "phone must be at least 7 digits"

### Test with Empty File
1. Create empty Excel file
2. Run import
3. Expected: "Excel file is empty" error

### Test with Wrong File Type
1. Try to upload `.txt` or `.csv` file
2. Run import
3. Expected: "Only Excel files (.xlsx, .xls) are allowed"

## Manual API Testing

### Test Template Download
```bash
curl -O http://localhost:3000/excel/template
# File saves as ac_orders_template.xlsx
```

### Test Import with curl
```bash
curl -X POST http://localhost:3000/excel/import \
  -F "file=@scripts/test-orders.xlsx"
```

### View Imported Orders
```bash
curl http://localhost:3000/orders
```

### Update Order Status
```bash
curl -X PUT http://localhost:3000/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

## Troubleshooting

### ❌ "Cannot GET /excel/template"
- Server not running
- Solution: `npm run dev`

### ❌ "Test file not found"
- Haven't created test Excel file
- Solution: `npm run test:create-excel`

### ❌ Database connection errors
- PostgreSQL not running or wrong credentials
- Solution: Check `.env` file and PostgreSQL connection

### ❌ File upload fails with "file size too large"
- Excel file is larger than 5MB
- Solution: Use smaller file or increase limit in `routes/excel.js`

## Next Steps

After successful tests:

1. **Create frontend upload form** - Build UI for file uploads
2. **Add authentication** - Secure the endpoints
3. **Add duplicate detection** - Prevent duplicate orders
4. **Add batch status updates** - Update multiple orders at once
5. **Create export feature** - Download orders as Excel