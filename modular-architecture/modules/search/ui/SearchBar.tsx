import { useState } from 'react';
import { useSearch } from '../model/useSearch';
import './SearchBar.css';

// UI component - logic extracted to hook
export const SearchBar = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const { performSearch, loading } = useSearch();

  const handleSearch = () => {
    performSearch({ origin, destination, date });
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="From"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
      />
      <input
        type="text"
        placeholder="To"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Searching...' : 'Search Flights'}
      </button>
    </div>
  );
};

