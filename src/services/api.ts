import { User, Product, Order, OrderStatus } from '../types';

const API_BASE = '/api';

export const api = {
  async getProducts(): Promise<Product[]> {
    const res = await fetch(`${API_BASE}/products`);
    return res.json();
  },

  async getCategories() {
    const res = await fetch(`${API_BASE}/categories`);
    return res.json();
  },

  async login(phone: string): Promise<User> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
    });
    return res.json();
  },

  async getAdminStats() {
    const res = await fetch(`${API_BASE}/stats/admin`);
    return res.json();
  },

  // SMS Simulation
  async sendOtp(phone: string) {
    console.log(`[SMS] Sending OTP to ${phone}`);
    return { success: true };
  },

  // Courier Simulation
  async bookParcel(orderId: string) {
    console.log(`[Courier] Booking parcel for order ${orderId}`);
    return { trackingId: `CP-${Math.random().toString(36).substr(2, 8).toUpperCase()}` };
  }
};
