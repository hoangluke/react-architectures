import { BookingFlow } from '../modules/booking';
import { FavoriteButton } from '../modules/favorites';
import { PriceAlert } from '../modules/price-alerts';
import { formatPrice } from '../shared/utils/formatters';
import type { Flight } from '../shared/types';
import './FlightCard.css';

interface FlightCardProps {
  flight: Flight;
  userId?: string;
}

// Component uses modules via public APIs
export const FlightCard = ({ flight, userId }: FlightCardProps) => {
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
        <BookingFlow flight={flight} />
      </div>
      {userId && (
        <PriceAlert
          origin={flight.origin}
          destination={flight.destination}
          currentPrice={flight.price}
          userId={userId}
        />
      )}
    </div>
  );
};

