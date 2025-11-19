import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { filterFlights } from "../utils/filters";
import "./Filters.css";
import { Flight } from "../types";

interface FiltersProps {
  flights: Flight[];
  onFilterChange: (filtered: Flight[]) => void;
}

export const Filters = ({ flights, onFilterChange }: FiltersProps) => {
  const [, setSearchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [airline, setAirline] = useState("");
  const [sortBy, setSortBy] = useState<"price" | "duration">("price");

  // Filter logic duplicated across components
  useEffect(() => {
    const filtered = filterFlights(flights, {
      priceRange,
      airline,
      sortBy,
    });
    onFilterChange(filtered);

    // URL sync logic also here
    setSearchParams({
      minPrice: priceRange[0].toString(),
      maxPrice: priceRange[1].toString(),
      airline: airline || "",
      sortBy: sortBy || "",
    });
  }, [priceRange, airline, sortBy, flights, onFilterChange, setSearchParams]);

  return (
    <div className="filters">
      <div>
        <label>Price Range</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={priceRange[1]}
          onChange={(e) =>
            setPriceRange([priceRange[0], Number(e.target.value)])
          }
        />
      </div>
      <div>
        <label>Airline</label>
        <select value={airline} onChange={(e) => setAirline(e.target.value)}>
          <option value="">All Airlines</option>
          <option value="Delta">Delta</option>
          <option value="United">United</option>
        </select>
      </div>
      <div>
        <label>Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "price" | "duration")}
        >
          <option value="price">Price</option>
          <option value="duration">Duration</option>
        </select>
      </div>
    </div>
  );
};
