import { useState } from "react";
import { useSearchFlights } from "../model/use-search-flights";
import "./search-bar.css";
import { Input } from "../../../shared/ui/input";
import { Button } from "../../../shared/ui/button";

// Feature: Search Bar - business capability
export const SearchBar = () => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const { searchFlights, isLoading } = useSearchFlights();

  const handleSearch = () => {
    searchFlights({ origin, destination, date });
  };

  return (
    <div className="search-bar">
      <Input
        placeholder="From"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
      />
      <Input
        placeholder="To"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <Input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <Button onClick={handleSearch} disabled={isLoading}>
        {isLoading ? "Searching..." : "Search Flights"}
      </Button>
    </div>
  );
};
