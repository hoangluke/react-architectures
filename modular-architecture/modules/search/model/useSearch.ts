import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchFlights } from '../../../shared/services/flightService';
import type { SearchParams } from './types';

// Business logic separated from UI
export const useSearch = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const performSearch = async (params: SearchParams) => {
    setLoading(true);
    try {
      const flights = await searchFlights(params);
      navigate('/results', { state: { flights } });
    } catch (error) {
      console.error('Search failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { performSearch, loading };
};

