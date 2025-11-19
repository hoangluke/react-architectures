export interface Flight {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  airline: string;
  price: number;
  duration: number;
}

export interface Booking {
  id: string;
  flightId: string;
  userId: string;
  status: "pending" | "confirmed" | "cancelled";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Review {
  id: string;
  flightId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Favorite {
  id: string;
  flightId: string;
  userId: string;
}

export interface PriceAlert {
  id: string;
  origin: string;
  destination: string;
  targetPrice: number;
  userId: string;
  isActive: boolean;
}
