import { useState, useEffect } from 'react';

// Business logic for filters feature
export const useFlightFilters = (onFiltersChange: (filters: {
  priceRange: [number, number];
  airline: string;
  sortBy: 'price' | 'duration';
}) => void) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 1000] as [number, number],
    airline: '',
    sortBy: 'price' as 'price' | 'duration',
  });

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  return {
    filters,
    updateFilters: setFilters,
  };
};

