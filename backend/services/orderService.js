import { supabase } from '../db/supabase.js';

export class OrderService {
  // Get all orders
  static async getAllOrders() {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch orders: ${error.message}`);
    }

    return data;
  }

  // Create a new order
  static async createOrder(orderData) {
    const { customer_name, phone, city, address, product_type, notes } = orderData;

    const { data, error } = await supabase
      .from('orders')
      .insert({
        customer_name,
        phone,
        city,
        address,
        product_type,
        notes,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create order: ${error.message}`);
    }

    return data;
  }

  // Update order status
  static async updateOrderStatus(id, status) {
    const { data, error } = await supabase
      .from('orders')
      .update({
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update order: ${error.message}`);
    }

    if (!data) {
      throw new Error('Order not found');
    }

    return data;
  }

  // Get order by ID (helper method)
  static async getOrderById(id) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Failed to fetch order: ${error.message}`);
    }

    return data;
  }
}