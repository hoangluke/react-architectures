import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingApi } from '../../../entities/booking';

// Business logic for booking feature
export const useCreateBooking = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const createBooking = async (flightId: string) => {
    setIsLoading(true);
    try {
      const booking = await bookingApi.create(flightId);
      navigate('/checkout', { state: { booking } });
    } catch (error) {
      console.error('Booking failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { createBooking, isLoading };
};

