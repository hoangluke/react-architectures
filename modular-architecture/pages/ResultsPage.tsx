import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FlightCard } from "../components/FlightCard";
import { Filters } from "../modules/filters";
import { searchFlights } from "../shared/services/flightService";
import type { Flight } from "../shared/types";
import "./ResultsPage.css";

// Page composes modules and components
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
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </div>
  );
};
