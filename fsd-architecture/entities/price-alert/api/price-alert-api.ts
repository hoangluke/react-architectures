import type { PriceAlert } from '../model/types';

// API layer for PriceAlert entity
export const priceAlertApi = {
  create: async (data: {
    origin: string;
    destination: string;
    targetPrice: number;
    userId: string;
  }): Promise<PriceAlert> => {
    const response = await fetch('/api/price-alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create price alert');
    return response.json();
  },

  getByUserId: async (userId: string): Promise<PriceAlert[]> => {
    const response = await fetch(`/api/price-alerts?userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch price alerts');
    return response.json();
  },
};

