import type { Flight } from '../../../entities/flight';

// Filter logic isolated in feature
export const applyFilters = (
  flights: Flight[],
  filters: {
    priceRange: [number, number];
    airline: string;
    sortBy: 'price' | 'duration';
  }
): Flight[] => {
  let filtered = [...flights];

  // Price filtering
  filtered = filtered.filter(
    (flight) =>
      flight.price >= filters.priceRange[0] &&
      flight.price <= filters.priceRange[1]
  );

  // Airline filtering
  if (filters.airline) {
    filtered = filtered.filter((flight) => flight.airline === filters.airline);
  }

  // Sorting
  if (filters.sortBy === 'price') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'duration') {
    filtered.sort((a, b) => a.duration - b.duration);
  }

  return filtered;
};

