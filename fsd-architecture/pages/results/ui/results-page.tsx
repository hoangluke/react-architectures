import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FlightFilters } from "../../../features/flight-filters";
import { FlightList } from "../../../widgets/flight-list";
import { applyFilters } from "../../../features/flight-filters";
import { flightApi } from "../../../entities/flight";
import type { Flight } from "../../../entities/flight";
import "./results-page.css";

// Page: Top-level composition
export const ResultsPage = () => {
  const location = useLocation();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const searchParams = location.state;
    if (searchParams?.flights) {
      setFlights(searchParams.flights);
      setFilteredFlights(searchParams.flights);
    } else {
      const params = new URLSearchParams(location.search);
      flightApi
        .search({
          origin: params.get("origin") || "",
          destination: params.get("destination") || "",
          date: params.get("date") || "",
        })
        .then((flights) => {
          setFlights(flights);
          setFilteredFlights(flights);
        });
    }
    setLoading(false);
  }, [location]);

  const handleFiltersChange = (filters: {
    priceRange: [number, number];
    airline: string;
    sortBy: "price" | "duration";
  }) => {
    const filtered = applyFilters(flights, filters);
    setFilteredFlights(filtered);
  };

  if (loading) return <div>Loading...</div>;

  const userId = "current-user"; // Would come from auth context

  return (
    <div className="results-page">
      <FlightFilters onFiltersChange={handleFiltersChange} />
      <FlightList flights={filteredFlights} userId={userId} />
    </div>
  );
};
