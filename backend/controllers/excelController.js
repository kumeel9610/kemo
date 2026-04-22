import fs from 'fs';
import { ExcelService } from '../services/excelService.js';
import XLSX from 'xlsx';

export const excelController = {
  // POST /excel/import - Import orders from Excel file
  async importOrders(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }

      // Check file type
      if (!req.file.originalname.match(/\.(xlsx|xls)$/)) {
        fs.unlinkSync(req.file.path); // Delete the uploaded file
        return res.status(400).json({
          success: false,
          message: 'Only Excel files (.xlsx, .xls) are allowed'
        });
      }

      // Import orders from Excel
      const results = await ExcelService.importOrdersFromExcel(req.file.path);

      // Clean up uploaded file
      fs.unlinkSync(req.file.path);

      // Return summary
      res.json({
        success: true,
        message: `Import completed: ${results.successful.length} succeeded, ${results.failed.length} failed`,
        data: results
      });
    } catch (error) {
      // Clean up uploaded file if it exists
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      console.error('Error importing orders:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to import orders',
        error: error.message
      });
    }
  },

  // GET /excel/template - Download Excel template
  async downloadTemplate(req, res) {
    try {
      const wb = ExcelService.generateExcelTemplate();

      res.setHeader('Content-Disposition', 'attachment; filename="ac_orders_template.xlsx"');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

      // Write workbook to response
      XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' });
      const buffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      res.end(Buffer.from(buffer));
    } catch (error) {
      console.error('Error downloading template:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to generate template',
        error: error.message
      });
    }
  }
};