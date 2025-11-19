import { FlightCard } from '../../../entities/flight';
import { ToggleFavorite } from '../../../features/toggle-favorite';
import { CreatePriceAlert } from '../../../features/create-price-alert';
import { BookingFlow } from '../../../features/booking-flow';
import type { Flight } from '../../../entities/flight';
import './flight-card-with-actions.css';

interface FlightCardWithActionsProps {
  flight: Flight;
  userId: string;
}

// Widget: Combines entity and features
export const FlightCardWithActions = ({ flight, userId }: FlightCardWithActionsProps) => {
  return (
    <div className="flight-card-with-actions">
      <FlightCard flight={flight} />
      <div className="flight-card-with-actions__actions">
        <ToggleFavorite flightId={flight.id} userId={userId} />
        <BookingFlow flightId={flight.id} />
      </div>
      <CreatePriceAlert
        origin={flight.origin}
        destination={flight.destination}
        currentPrice={flight.price}
        userId={userId}
      />
    </div>
  );
};

