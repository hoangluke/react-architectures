import { Flight } from '../types';
import { formatPrice } from '../utils/formatters';
import { useBooking } from '../hooks/useBooking';
import { FavoriteButton } from './FavoriteButton';
import { PriceAlert } from './PriceAlert';
import './FlightCard.css';

interface FlightCardProps {
  flight: Flight;
  userId?: string;
}

export const FlightCard = ({ flight, userId }: FlightCardProps) => {
  const { bookFlight } = useBooking();

  const handleBook = () => {
    // Booking logic mixed with display component
    bookFlight(flight.id);
  };

  return (
    <div className="flight-card">
      <div className="flight-info">
        <span>{flight.origin} → {flight.destination}</span>
        <span>{flight.departureTime} - {flight.arrivalTime}</span>
        <span>{flight.airline}</span>
      </div>
      <div className="flight-price">
        {formatPrice(flight.price)}
      </div>
      <div className="flight-actions">
        {userId && <FavoriteButton flightId={flight.id} userId={userId} />}
        <button onClick={handleBook}>Book Now</button>
      </div>
      <PriceAlert
        origin={flight.origin}
        destination={flight.destination}
        currentPrice={flight.price}
      />
    </div>
  );
};
