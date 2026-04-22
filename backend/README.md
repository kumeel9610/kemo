# AC Installation Backend API

A Node.js + Express + PostgreSQL REST API for managing AC installation orders.

## Features

- RESTful API for order management
- PostgreSQL database with proper schema
- Excel import functionality for bulk orders
- Clean architecture with separation of concerns
- Error handling and validation
- Environment-based configuration

## API Endpoints

### Orders
- `GET /orders` - Get all orders
- `POST /orders` - Create a new order
- `PUT /orders/:id/status` - Update order status

### Excel Import
- `GET /excel/template` - Download Excel template
- `POST /excel/import` - Import orders from Excel file

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/ac_installation_db
   PORT=3000
   ```

3. Create the database and run the schema:
   ```sql
   -- Run the SQL in db/schema.sql
   ```

4. Start the server:
   ```bash
   npm run dev  # For development
   npm start    # For production
   ```

## API Usage

### Get All Orders
```bash
curl http://localhost:3000/orders
```

### Create a Single Order
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Ahmed Hassan",
    "phone": "966501234567",
    "city": "Riyadh",
    "address": "Al Nakheel District, Building 123",
    "product_type": "Window AC Unit",
    "notes": "Installation preferred on weekends"
  }'
```

### Update Order Status
```bash
curl -X PUT http://localhost:3000/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

### Download Excel Template
```bash
curl -O http://localhost:3000/excel/template
# File will be saved as ac_orders_template.xlsx
```

### Import Orders from Excel
```bash
curl -X POST http://localhost:3000/excel/import \
  -F "file=@orders.xlsx"
```

The response will include:
- Total rows processed
- Successfully imported orders with IDs
- Failed rows with reasons and row numbers

## Project Structure

```
backend/
├── controllers/      # Request handlers
├── db/              # Database connection and schema
├── routes/          # Route definitions
├── services/        # Business logic
├── uploads/         # Temporary file storage
├── .env             # Environment variables
├── .gitignore       # Git ignore rules
├── package.json     # Dependencies
├── server.js        # Main server file
└── README.md        # This file
```

## Excel Import Format

The Excel file should have the following columns:
- `customer_name` (required)
- `phone` (required, must be at least 7 digits)
- `city` (required)
- `address` (required)
- `product_type` (required)
- `notes` (optional)

Download the template to see the expected format.