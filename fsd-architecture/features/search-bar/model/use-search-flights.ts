import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { flightApi } from '../../../entities/flight';

// Business logic for search feature
export const useSearchFlights = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const searchFlights = async (params: {
    origin: string;
    destination: string;
    date: string;
  }) => {
    setIsLoading(true);
    try {
      const flights = await flightApi.search(params);
      navigate('/results', { state: { flights } });
    } catch (error) {
      console.error('Search failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { searchFlights, isLoading };
};

