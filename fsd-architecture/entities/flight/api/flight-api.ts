import type { Flight } from '../model/types';

// API layer for Flight entity
export const flightApi = {
  search: async (params: {
    origin: string;
    destination: string;
    date: string;
  }): Promise<Flight[]> => {
    const response = await fetch('/api/flights/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new Error('Failed to search flights');
    }

    return response.json();
  },

  getById: async (id: string): Promise<Flight> => {
    const response = await fetch(`/api/flights/${id}`);

    if (!response.ok) {
      throw new Error('Failed to fetch flight');
    }

    return response.json();
  },
};

