export type UserRole = 'ADMIN' | 'SELLER' | 'CUSTOMER';

export interface User {
  id: string;
  phone: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface SellerProfile {
  userId: string;
  shopName: string;
  description: string;
  logo?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  commissionRate: number;
  balance: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

export interface Product {
  id: string;
  sellerId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  status: 'DRAFT' | 'PENDING' | 'PUBLISHED';
  createdAt: string;
}

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'READY_TO_SHIP' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';

export interface Order {
  id: string;
  customerId: string;
  totalAmount: number;
  deliveryCharge: number;
  status: OrderStatus;
  paymentMethod: 'COD' | 'BKASH' | 'NAGAD' | 'ROCKET';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  shippingAddress: string;
  city: string;
  area: string;
  trackingId?: string;
  courierName?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  sellerId: string;
  quantity: number;
  price: number;
}
