// Domain model for PriceAlert entity
export interface PriceAlert {
  id: string;
  origin: string;
  destination: string;
  targetPrice: number;
  userId: string;
  isActive: boolean;
}

