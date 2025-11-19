import { useState, useEffect } from 'react';
import { getBookings } from '../../../shared/services/bookingService';
import type { Booking } from '../../../shared/types';

// Booking history logic encapsulated in module
export const useBookingHistory = (userId: string) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookings(userId).then(setBookings).finally(() => setLoading(false));
  }, [userId]);

  return { bookings, loading };
};

