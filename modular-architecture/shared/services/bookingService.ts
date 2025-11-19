import type { Booking } from '../types';

export const getBookings = async (userId: string): Promise<Booking[]> => {
  const response = await fetch(`/api/bookings?userId=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch bookings');
  return response.json();
};

