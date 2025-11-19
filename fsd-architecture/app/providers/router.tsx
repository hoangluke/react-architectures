import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from '../../pages/home';
import { ResultsPage } from '../../pages/results';
import { CheckoutPage } from '../../pages/checkout';
import { FlightDetailsPage } from '../../pages/flight-details';
import { ProfilePage } from '../../pages/profile';

// Global routing configuration
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/flight/:id" element={<FlightDetailsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
};

