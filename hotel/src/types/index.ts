export interface Room {
  id: string;
  number: string;
  type: 'single' | 'double' | 'matrimonial' | 'suite' | 'family';
  price: number;
  capacity: number;
  amenities: string[];
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  description: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'guest' | 'admin' | 'staff';
  registrationDate: string;
  totalStays: number;
}

export interface Reservation {
  id: string;
  userId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  totalAmount: number;
  services: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'food' | 'spa' | 'transport' | 'entertainment' | 'laundry';
  available: boolean;
}

export interface Consumption {
  id: string;
  reservationId: string;
  serviceId: string;
  quantity: number;
  amount: number;
  date: string;
  status: 'pending' | 'paid';
}

export interface Payment {
  id: string;
  reservationId: string;
  amount: number;
  method: 'cash' | 'card' | 'transfer';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  reference?: string;
}