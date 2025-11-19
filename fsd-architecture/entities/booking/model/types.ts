// Domain model for Booking entity
export interface Booking {
  id: string;
  flightId: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

