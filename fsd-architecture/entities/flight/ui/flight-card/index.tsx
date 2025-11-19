import { formatPrice } from '../../../../shared/lib/formatters';
import type { Flight } from '../../model/types';
import './flight-card.css';

interface FlightCardProps {
  flight: Flight;
  onBook?: (flightId: string) => void;
}

// UI component for Flight entity
export const FlightCard = ({ flight, onBook }: FlightCardProps) => {
  return (
    <div className="flight-card">
      <div className="flight-card__info">
        <span>{flight.origin} → {flight.destination}</span>
        <span>{flight.departureTime} - {flight.arrivalTime}</span>
        <span>{flight.airline}</span>
      </div>
      <div className="flight-card__price">
        {formatPrice(flight.price)}
      </div>
      {onBook && (
        <button onClick={() => onBook(flight.id)}>Book Now</button>
      )}
    </div>
  );
};

