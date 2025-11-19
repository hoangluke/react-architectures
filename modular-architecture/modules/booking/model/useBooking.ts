import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookFlight } from '../../../shared/services/flightService';

// Booking logic encapsulated in module
export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const bookFlightById = async (flightId: string) => {
    setLoading(true);
    try {
      const booking = await bookFlight(flightId);
      navigate('/checkout', { state: { booking } });
    } catch (error) {
      console.error('Booking failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { bookFlightById, loading };
};

