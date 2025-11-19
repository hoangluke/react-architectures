import { Select } from "../../../shared/ui/select";
import { useFlightFilters } from "../model/use-flight-filters";
import "./flight-filters.css";

interface FlightFiltersProps {
  onFiltersChange: (filters: {
    priceRange: [number, number];
    airline: string;
    sortBy: "price" | "duration";
  }) => void;
}

// Feature: Flight Filters - business capability
export const FlightFilters = ({ onFiltersChange }: FlightFiltersProps) => {
  const { filters, updateFilters } = useFlightFilters(onFiltersChange);

  return (
    <div className="flight-filters">
      <div className="flight-filters__item">
        <label>Price Range</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={filters.priceRange[1]}
          onChange={(e) =>
            updateFilters({
              ...filters,
              priceRange: [filters.priceRange[0], Number(e.target.value)],
            })
          }
        />
      </div>
      <div className="flight-filters__item">
        <label>Airline</label>
        <Select
          value={filters.airline}
          onChange={(value) => updateFilters({ ...filters, airline: value })}
          options={[
            { value: "", label: "All Airlines" },
            { value: "Delta", label: "Delta" },
            { value: "United", label: "United" },
          ]}
        />
      </div>
      <div className="flight-filters__item">
        <label>Sort By</label>
        <Select
          value={filters.sortBy}
          onChange={(value) =>
            updateFilters({ ...filters, sortBy: value as "price" | "duration" })
          }
          options={[
            { value: "price", label: "Price" },
            { value: "duration", label: "Duration" },
          ]}
        />
      </div>
    </div>
  );
};
