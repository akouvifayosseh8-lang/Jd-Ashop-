export type UserRole = 'buyer' | 'seller' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  bio?: string;
  tiktokProfile?: string;
  moovMoneyNumber?: string;
  tmoneyNumber?: string;
  createdAt: any;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  type: 'physical' | 'digital';
  imageUrls: string[];
  digitalFileUrl?: string;
  isPromoted: boolean;
  promotionPrice?: number;
  promotionEndDate?: any;
  createdAt: any;
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'card' | 'moov' | 'tmoney';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  buyerId: string;
  sellerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentDetails?: any;
  createdAt: any;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export interface LiveStream {
  id: string;
  sellerId: string;
  sellerName?: string;
  title: string;
  tiktokUrl: string;
  status: 'live' | 'ended';
  startedAt: any;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: any;
}
