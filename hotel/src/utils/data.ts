import type { Consumption, Payment, Reservation, Room, Service, User } from "../types";

export const rooms: Room[] = [
  {
    id: '1',
    number: '101',
    type: 'single',
    price: 85,
    capacity: 1,
    amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Baño Privado'],
    status: 'available',
    description: 'Habitación individual cómoda y moderna',
    image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg'
  },
  {
    id: '2',
    number: '201',
    type: 'matrimonial',
    price: 150,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Jacuzzi', 'Minibar', 'Vista al Mar'],
    status: 'occupied',
    description: 'Habitación matrimonial con vista panorámica',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg'
  },
  {
    id: '3',
    number: '301',
    type: 'suite',
    price: 280,
    capacity: 4,
    amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Jacuzzi', 'Minibar', 'Sala Separada', 'Balcón'],
    status: 'available',
    description: 'Suite de lujo con todas las comodidades',
    image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg'
  },
  {
    id: '4',
    number: '102',
    type: 'double',
    price: 120,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Baño Privado'],
    status: 'maintenance',
    description: 'Habitación doble con dos camas individuales',
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg'
  },
  {
    id: '5',
    number: '401',
    type: 'family',
    price: 200,
    capacity: 6,
    amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Cocina', 'Sala de Estar', '2 Baños'],
    status: 'reserved',
    description: 'Habitación familiar espaciosa',
    image: 'https://images.pexels.com/photos/775219/pexels-photo-775219.jpeg'
  }
];

export const users: User[] = [
  {
    id: '1',
    name: 'María González',
    email: 'maria@email.com',
    phone: '+34 600 123 456',
    role: 'guest',
    registrationDate: '2024-01-15',
    totalStays: 3
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    email: 'carlos@email.com',
    phone: '+34 700 234 567',
    role: 'guest',
    registrationDate: '2024-02-20',
    totalStays: 1
  },
  {
    id: '3',
    name: 'Ana Martínez',
    email: 'ana@hotel.com',
    phone: '+34 800 345 678',
    role: 'admin',
    registrationDate: '2023-01-01',
    totalStays: 0
  }
];

export const services: Service[] = [
  {
    id: '1',
    name: 'Desayuno Continental',
    description: 'Desayuno buffet con variedad de productos frescos',
    price: 25,
    category: 'food',
    available: true
  },
  {
    id: '2',
    name: 'Masaje Relajante',
    description: 'Sesión de masaje terapéutico de 60 minutos',
    price: 80,
    category: 'spa',
    available: true
  },
  {
    id: '3',
    name: 'Transporte al Aeropuerto',
    description: 'Servicio de traslado desde/hacia el aeropuerto',
    price: 35,
    category: 'transport',
    available: true
  },
  {
    id: '4',
    name: 'Lavandería Express',
    description: 'Servicio de lavado y planchado en 24 horas',
    price: 15,
    category: 'laundry',
    available: true
  }
];

export const reservations: Reservation[] = [
  {
    id: '1',
    userId: '1',
    roomId: '2',
    checkIn: '2024-12-20',
    checkOut: '2024-12-25',
    guests: 2,
    status: 'confirmed',
    totalAmount: 750,
    services: ['1', '2']
  },
  {
    id: '2',
    userId: '2',
    roomId: '3',
    checkIn: '2024-12-22',
    checkOut: '2024-12-26',
    guests: 3,
    status: 'pending',
    totalAmount: 1120,
    services: ['1', '3']
  }
];

export const consumption: Consumption[] = [
  {
    id: '1',
    reservationId: '1',
    serviceId: '1',
    quantity: 2,
    amount: 50,
    date: '2024-12-20',
    status: 'paid'
  },
  {
    id: '2',
    reservationId: '1',
    serviceId: '2',
    quantity: 1,
    amount: 80,
    date: '2024-12-21',
    status: 'pending'
  }
];

export const payments: Payment[] = [
  {
    id: '1',
    reservationId: '1',
    amount: 375,
    method: 'card',
    status: 'completed',
    date: '2024-12-18',
    reference: 'TXN123456'
  },
  {
    id: '2',
    reservationId: '2',
    amount: 560,
    method: 'transfer',
    status: 'pending',
    date: '2024-12-19',
    reference: 'TXN123457'
  }
];