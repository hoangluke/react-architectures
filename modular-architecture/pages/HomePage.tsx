import { SearchBar } from '../modules/search';
import './HomePage.css';

// Page composes modules
export const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Find Your Perfect Flight</h1>
      <SearchBar />
    </div>
  );
};

