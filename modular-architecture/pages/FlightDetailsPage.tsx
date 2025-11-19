import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getFlightById } from '../shared/services/flightService';
import { FlightCard } from '../components/FlightCard';
import { FlightReviews } from '../modules/reviews';
import { PriceAlert } from '../modules/price-alerts';
import { FavoriteButton } from '../modules/favorites';
import { useBooking } from '../modules/booking';
import type { Flight } from '../shared/types';
import './FlightDetailsPage.css';

// Page composes modules - cleaner than Classic
export const FlightDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const { bookFlightById } = useBooking();
  const userId = 'current-user'; // Would come from auth context

  useEffect(() => {
    if (id) {
      getFlightById(id).then(setFlight).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!flight) return <div>Flight not found</div>;

  return (
    <div className="flight-details-page">
      <h1>Flight Details</h1>
      <div className="flight-header">
        <FlightCard flight={flight} userId={userId} />
        <div className="flight-actions">
          <FavoriteButton flightId={flight.id} userId={userId} />
          <button onClick={() => bookFlightById(flight.id)}>Book Now</button>
        </div>
      </div>
      <PriceAlert
        origin={flight.origin}
        destination={flight.destination}
        currentPrice={flight.price}
        userId={userId}
      />
      <FlightReviews flightId={flight.id} userId={userId} />
    </div>
  );
};

