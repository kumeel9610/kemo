import XLSX from 'xlsx';
import { OrderService } from './orderService.js';

export class ExcelService {
  // Parse and import Excel file
  static async importOrdersFromExcel(filePath) {
    try {
      // Read the Excel file
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      
      // Convert sheet to JSON array
      const rows = XLSX.utils.sheet_to_json(worksheet);

      if (rows.length === 0) {
        throw new Error('Excel file is empty');
      }

      const results = {
        total: rows.length,
        successful: [],
        failed: []
      };

      // Process each row
      for (let index = 0; index < rows.length; index++) {
        const row = rows[index];
        const rowNumber = index + 2; // +2 because spreadsheet rows start at 1, and there's a header

        try {
          // Validate required fields
          const validation = this.validateOrderRow(row);
          if (!validation.isValid) {
            results.failed.push({
              rowNumber,
              reason: validation.errors.join(', '),
              data: row
            });
            continue;
          }

          // Create order
          const order = await OrderService.createOrder({
            customer_name: row.customer_name?.trim(),
            phone: row.phone?.trim(),
            city: row.city?.trim(),
            address: row.address?.trim(),
            product_type: row.product_type?.trim(),
            notes: row.notes?.trim() || ''
          });

          results.successful.push({
            rowNumber,
            orderId: order.id,
            data: order
          });
        } catch (error) {
          results.failed.push({
            rowNumber,
            reason: error.message,
            data: row
          });
        }
      }

      return results;
    } catch (error) {
      throw new Error(`Excel import failed: ${error.message}`);
    }
  }

  // Validate order row
  static validateOrderRow(row) {
    const errors = [];

    // Check required fields
    if (!row.customer_name || String(row.customer_name).trim() === '') {
      errors.push('customer_name is required');
    }

    if (!row.phone || String(row.phone).trim() === '') {
      errors.push('phone is required');
    }

    if (!row.city || String(row.city).trim() === '') {
      errors.push('city is required');
    }

    if (!row.address || String(row.address).trim() === '') {
      errors.push('address is required');
    }

    if (!row.product_type || String(row.product_type).trim() === '') {
      errors.push('product_type is required');
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^\d{7,}$/;
    if (row.phone && !phoneRegex.test(String(row.phone).replace(/\D/g, ''))) {
      errors.push('phone must be at least 7 digits');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Get Excel template
  static generateExcelTemplate() {
    const headers = ['customer_name', 'phone', 'city', 'address', 'product_type', 'notes'];
    const sampleData = [
      {
        customer_name: 'Ahmed Hassan',
        phone: '966501234567',
        city: 'Riyadh',
        address: 'Al Nakheel District, Building 123',
        product_type: 'Window AC Unit',
        notes: 'Installation preferred on weekends'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(sampleData);
    ws['!cols'] = [
      { wch: 15 },
      { wch: 15 },
      { wch: 12 },
      { wch: 25 },
      { wch: 15 },
      { wch: 25 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Orders');

    return wb;
  }
}