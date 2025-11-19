import { useEffect } from 'react';
import { useFilters } from '../model/useFilters';
import type { Flight } from '../../../shared/types';
import './Filters.css';

interface FiltersProps {
  flights: Flight[];
  onFilterChange: (filtered: Flight[]) => void;
}

// UI component using module logic
export const Filters = ({ flights, onFilterChange }: FiltersProps) => {
  const { filteredFlights, filterOptions, setFilterOptions } = useFilters(flights);

  // Notify parent of changes
  useEffect(() => {
    onFilterChange(filteredFlights);
  }, [filteredFlights, onFilterChange]);

  return (
    <div className="filters">
      <div>
        <label>Price Range</label>
        <input
          type="range"
          min="0"
          max="1000"
          value={filterOptions.priceRange[1]}
          onChange={(e) =>
            setFilterOptions({
              ...filterOptions,
              priceRange: [filterOptions.priceRange[0], Number(e.target.value)],
            })
          }
        />
      </div>
      <div>
        <label>Airline</label>
        <select
          value={filterOptions.airline}
          onChange={(e) =>
            setFilterOptions({ ...filterOptions, airline: e.target.value })
          }
        >
          <option value="">All Airlines</option>
          <option value="Delta">Delta</option>
          <option value="United">United</option>
        </select>
      </div>
      <div>
        <label>Sort By</label>
        <select
          value={filterOptions.sortBy}
          onChange={(e) =>
            setFilterOptions({
              ...filterOptions,
              sortBy: e.target.value as 'price' | 'duration',
            })
          }
        >
          <option value="price">Price</option>
          <option value="duration">Duration</option>
        </select>
      </div>
    </div>
  );
};

