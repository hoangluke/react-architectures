import { useBooking } from '../model/useBooking';
import type { Flight } from '../../../shared/types';
import './BookingFlow.css';

interface BookingFlowProps {
  flight: Flight;
}

export const BookingFlow = ({ flight }: BookingFlowProps) => {
  const { bookFlightById, loading } = useBooking();

  return (
    <button onClick={() => bookFlightById(flight.id)} disabled={loading}>
      {loading ? 'Booking...' : 'Book Now'}
    </button>
  );
};

