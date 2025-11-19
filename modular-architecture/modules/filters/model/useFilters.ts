import { useState, useMemo } from 'react';
import { filterFlights } from '../../../shared/utils/filters';
import type { FilterOptions } from './types';
import type { Flight } from '../../../shared/types';

// Filter logic encapsulated in module
export const useFilters = (flights: Flight[]) => {
  const [options, setOptions] = useState<FilterOptions>({
    priceRange: [0, 1000],
    airline: '',
    sortBy: 'price',
  });

  const filteredFlights = useMemo(() => {
    return filterFlights(flights, options);
  }, [flights, options]);

  return {
    filteredFlights,
    filterOptions: options,
    setFilterOptions: setOptions,
  };
};

