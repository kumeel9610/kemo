import { pool } from '../db/connection.js';

export class OrderService {
  // Get all orders
  static async getAllOrders() {
    const query = 'SELECT * FROM orders ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  // Create a new order
  static async createOrder(orderData) {
    const { customer_name, phone, city, address, product_type, notes } = orderData;
    const query = `
      INSERT INTO orders (customer_name, phone, city, address, product_type, notes)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [customer_name, phone, city, address, product_type, notes];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // Update order status
  static async updateOrderStatus(id, status) {
    const query = `
      UPDATE orders
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *
    `;
    const values = [status, id];
    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
      throw new Error('Order not found');
    }
    return result.rows[0];
  }

  // Get order by ID (helper method)
  static async getOrderById(id) {
    const query = 'SELECT * FROM orders WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}