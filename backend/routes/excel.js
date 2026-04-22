import express from 'express';
import multer from 'multer';
import { excelController } from '../controllers/excelController.js';

const router = express.Router();

// Configure multer for file upload
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Only accept Excel files
    if (file.originalname.match(/\.(xlsx|xls)$/)) {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files are allowed'));
    }
  }
});

// POST /excel/import - Import orders from Excel
router.post('/import', upload.single('file'), excelController.importOrders);

// GET /excel/template - Download Excel template
router.get('/template', excelController.downloadTemplate);

export default router;