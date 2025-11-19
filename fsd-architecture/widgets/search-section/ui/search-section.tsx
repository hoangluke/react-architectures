import { SearchBar } from '../../../features/search-bar';
import './search-section.css';

// Widget: Composite UI block combining features
export const SearchSection = () => {
  return (
    <div className="search-section">
      <h1>Find Your Perfect Flight</h1>
      <SearchBar />
    </div>
  );
};

