# Excel Import Feature

## Overview

The Excel import feature allows bulk importing of AC installation orders from Excel files. It validates data, handles errors gracefully, and provides a detailed summary of the import process.

## How It Works

### 1. **File Upload & Parsing** (`services/excelService.js`)
- Reads the Excel file using the `xlsx` library
- Extracts data from the first sheet
- Converts rows to JSON objects

### 2. **Row Validation**
Each row is validated for:
- **Required fields**: customer_name, phone, city, address, product_type
- **Phone format**: At least 7 digits (validates by removing non-digits)
- **Field trimming**: Removes leading/trailing whitespace

### 3. **Database Operations**
- Successfully validated rows are inserted into the orders table
- Each order gets a unique ID and timestamps
- If a row fails, it's added to the failed list without stopping the import

### 4. **Response Summary**
Returns detailed information about the import:
```json
{
  "success": true,
  "message": "Import completed: 48 succeeded, 2 failed",
  "data": {
    "total": 50,
    "successful": [
      {
        "rowNumber": 2,
        "orderId": 1,
        "data": { ... }
      }
    ],
    "failed": [
      {
        "rowNumber": 3,
        "reason": "customer_name is required",
        "data": { ... }
      }
    ]
  }
}
```

## API Endpoints

### Download Template
```
GET /excel/template
```
Downloads a pre-formatted Excel template with sample data and proper column widths.

### Import Orders
```
POST /excel/import
Content-Type: multipart/form-data

Request:
- Field name: `file`
- Value: Excel file (.xlsx or .xls)

Response:
{
  "success": true,
  "message": "Import completed: X succeeded, Y failed",
  "data": {
    "total": number,
    "successful": array,
    "failed": array
  }
}
```

## File Structure

### `services/excelService.js`
- `importOrdersFromExcel(filePath)` - Main import function
- `validateOrderRow(row)` - Validates a single row
- `generateExcelTemplate()` - Creates a downloadable template

### `controllers/excelController.js`
- `importOrders(req, res)` - Handles file upload and import
- `downloadTemplate(req, res)` - Serves the template file

### `routes/excel.js`
- Configures multer for file uploads
- Sets file size limit (5MB)
- Validates file type (Excel only)
- Maps routes to controller methods

## Key Features

### ✅ Validation
- All required fields are checked
- Phone number format is validated
- Whitespace is trimmed from all values

### ✅ Error Handling
- Individual row failures don't stop the import
- Failed rows are logged with exact error reason
- Row numbers are included for easy identification

### ✅ Clean Service Layer
- Database operations isolated in `ExcelService`
- Controller only handles HTTP concerns
- Easy to test and maintain

### ✅ File Management
- Temporary uploaded files are automatically deleted after processing
- 5MB file size limit prevents large uploads
- Only Excel files (.xlsx, .xls) are accepted

## Usage Example

1. **Download template**:
   ```bash
   curl -O http://localhost:3000/excel/template
   ```

2. **Fill template with your data** - Keep the same columns, add your rows

3. **Upload file**:
   ```bash
   curl -X POST http://localhost:3000/excel/import \
     -F "file=@my_orders.xlsx"
   ```

4. **Check results** - Review successful and failed rows in the response

## Error Scenarios

| Error | Message |
|-------|---------|
| No file uploaded | "No file uploaded" |
| Wrong file type | "Only Excel files (.xlsx, .xls) are allowed" |
| Empty Excel file | "Excel file is empty" |
| Missing required field | "customer_name is required" |
| Invalid phone format | "phone must be at least 7 digits" |
| Database error | "Failed to create order: [error details]" |

## Best Practices

1. **Use the template** - Ensures consistent format
2. **Check row numbers** - Failed rows show their row number in the Excel file
3. **Batch imports** - You can import multiple times
4. **Review errors** - Read the failure reasons to fix data before re-importing

## Technical Details

- **Library**: xlsx (0.18.5) for Excel parsing
- **Upload handler**: multer (1.4.5-lts.1) for file uploads
- **File limit**: 5MB
- **Supported formats**: .xlsx, .xls
- **Temp storage**: `/backend/uploads/` (auto-cleaned)