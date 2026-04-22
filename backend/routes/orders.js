import express from 'express';
import { orderController } from '../controllers/orderController.js';

const router = express.Router();

// GET /orders - List all orders
router.get('/', orderController.getAllOrders);

// POST /orders - Create new order
router.post('/', orderController.createOrder);

// PUT /orders/:id/status - Update order status
router.put('/:id/status', orderController.updateOrderStatus);

export default router;