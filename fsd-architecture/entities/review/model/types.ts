// Domain model for Review entity
export interface Review {
  id: string;
  flightId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

