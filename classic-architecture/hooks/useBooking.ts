import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookFlight as bookFlightApi } from '../services/flightService';

// Custom hook - but booking logic scattered across components
export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const bookFlight = async (flightId: string) => {
    setLoading(true);
    try {
      const booking = await bookFlightApi(flightId);
      navigate('/checkout', { state: { booking } });
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return { bookFlight, loading };
};

