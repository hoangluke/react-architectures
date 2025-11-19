import type { Booking } from '../model/types';

// API layer for Booking entity
export const bookingApi = {
  create: async (flightId: string): Promise<Booking> => {
    const response = await fetch(`/api/flights/${flightId}/book`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Failed to create booking');
    }

    return response.json();
  },

  getById: async (id: string): Promise<Booking> => {
    const response = await fetch(`/api/bookings/${id}`);

    if (!response.ok) {
      throw new Error('Failed to fetch booking');
    }

    return response.json();
  },
};

