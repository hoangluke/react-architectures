import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FlightCard } from "../components/FlightCard";
import { Filters } from "../components/Filters";
import { searchFlights } from "../services/flightService";
import { Flight } from "../types";
import "./ResultsPage.css";

export const ResultsPage = () => {
  const location = useLocation();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Data fetching logic in page component
    const searchParams = location.state;
    if (searchParams?.flights) {
      setFlights(searchParams.flights);
      setFilteredFlights(searchParams.flights);
    } else {
      // Fallback: fetch from URL params
      const params = new URLSearchParams(location.search);
      searchFlights({
        origin: params.get("origin") || "",
        destination: params.get("destination") || "",
        date: params.get("date") || "",
      }).then((flights) => {
        setFlights(flights);
        setFilteredFlights(flights);
      });
    }
    setLoading(false);
  }, [location]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="results-page">
      <Filters flights={flights} onFilterChange={setFilteredFlights} />
      <div className="flight-list">
        {filteredFlights.map((flight) => (
          <FlightCard key={flight.id} flight={flight} userId="current-user" />
        ))}
      </div>
    </div>
  );
};
