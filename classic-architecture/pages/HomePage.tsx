import { SearchBar } from '../components/SearchBar';
import './HomePage.css';

export const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Find Your Perfect Flight</h1>
      <SearchBar />
    </div>
  );
};

