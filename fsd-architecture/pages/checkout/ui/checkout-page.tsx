import { useLocation } from 'react-router-dom';
import type { Booking } from '../../../entities/booking';
import './checkout-page.css';

// Page: Top-level composition
export const CheckoutPage = () => {
  const location = useLocation();
  const booking = location.state?.booking as Booking | undefined;

  if (!booking) {
    return <div>No booking found</div>;
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <p>Booking ID: {booking.id}</p>
      <p>Status: {booking.status}</p>
    </div>
  );
};

