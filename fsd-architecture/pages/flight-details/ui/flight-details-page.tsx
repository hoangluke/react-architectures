import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { flightApi } from '../../../entities/flight';
import { FlightCardWithActions } from '../../../widgets/flight-card-with-actions';
import { ReviewsSection } from '../../../widgets/reviews-section';
import type { Flight } from '../../../entities/flight';
import './flight-details-page.css';

// Page: Top-level composition
export const FlightDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const userId = 'current-user'; // Would come from auth context

  useEffect(() => {
    if (id) {
      flightApi
        .getById(id)
        .then(setFlight)
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!flight) return <div>Flight not found</div>;

  return (
    <div className="flight-details-page">
      <h1>Flight Details</h1>
      <FlightCardWithActions flight={flight} userId={userId} />
      <ReviewsSection flightId={flight.id} userId={userId} />
    </div>
  );
};

