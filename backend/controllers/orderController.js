import { OrderService } from '../services/orderService.js';

export const orderController = {
  // GET /orders - List all orders
  async getAllOrders(req, res) {
    try {
      const orders = await OrderService.getAllOrders();
      res.json({
        success: true,
        data: orders
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch orders',
        error: error.message
      });
    }
  },

  // POST /orders - Create new order
  async createOrder(req, res) {
    try {
      const { customer_name, phone, city, address, product_type, notes } = req.body;

      // Basic validation
      if (!customer_name || !phone || !city || !address || !product_type) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields'
        });
      }

      const newOrder = await OrderService.createOrder({
        customer_name,
        phone,
        city,
        address,
        product_type,
        notes
      });

      res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: newOrder
      });
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create order',
        error: error.message
      });
    }
  },

  // PUT /orders/:id/status - Update order status
  async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const updatedOrder = await OrderService.updateOrderStatus(id, status);

      res.json({
        success: true,
        message: 'Order status updated successfully',
        data: updatedOrder
      });
    } catch (error) {
      console.error('Error updating order status:', error);
      if (error.message === 'Order not found') {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }
      res.status(500).json({
        success: false,
        message: 'Failed to update order status',
        error: error.message
      });
    }
  }
};