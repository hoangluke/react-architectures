import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getFlightById } from '../services/flightService';
import { Flight } from '../types';
import { FlightReviews } from '../components/FlightReviews';
import { PriceAlert } from '../components/PriceAlert';
import { FavoriteButton } from '../components/FavoriteButton';
import { useBooking } from '../hooks/useBooking';
import './FlightDetailsPage.css';

// Page with lots of mixed concerns - data fetching, UI, business logic
export const FlightDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const { bookFlight } = useBooking();

  useEffect(() => {
    // Data fetching logic in page component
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
        <div>
          <h2>{flight.origin} → {flight.destination}</h2>
          <p>{flight.airline}</p>
          <p>{flight.departureTime} - {flight.arrivalTime}</p>
          <p>Duration: {flight.duration} minutes</p>
        </div>
        <div className="flight-actions">
          <FavoriteButton flightId={flight.id} userId="current-user" />
          <button onClick={() => bookFlight(flight.id)}>Book Now</button>
        </div>
      </div>
      <PriceAlert
        origin={flight.origin}
        destination={flight.destination}
        currentPrice={flight.price}
      />
      <FlightReviews flightId={flight.id} />
    </div>
  );
};

