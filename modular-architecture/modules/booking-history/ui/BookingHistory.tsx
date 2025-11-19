import { useBookingHistory } from '../model/useBookingHistory';
import './BookingHistory.css';

interface BookingHistoryProps {
  userId: string;
}

// UI component using module logic
export const BookingHistory = ({ userId }: BookingHistoryProps) => {
  const { bookings, loading } = useBookingHistory(userId);

  if (loading) return <div>Loading bookings...</div>;

  return (
    <div className="booking-history">
      <h2>Booking History</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-item">
              <div>Booking ID: {booking.id}</div>
              <div>Status: {booking.status}</div>
              <div>Flight ID: {booking.flightId}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

