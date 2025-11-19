import { Flight } from "../types";

// Utility function - used in multiple places, but logic scattered
export const filterFlights = (
  flights: Flight[],
  filters: {
    priceRange: [number, number];
    airline: string;
    sortBy: "price" | "duration";
  }
) => {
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

  // Sorting logic duplicated
  if (filters.sortBy === "price") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === "duration") {
    filtered.sort((a, b) => a.duration - b.duration);
  }

  return filtered;
};
