import { useViewBookingHistory } from '../model/use-view-booking-history';
import './view-booking-history.css';

interface ViewBookingHistoryProps {
  userId: string;
}

// Feature: View Booking History - business capability
export const ViewBookingHistory = ({ userId }: ViewBookingHistoryProps) => {
  const { bookings, isLoading } = useViewBookingHistory(userId);

  if (isLoading) return <div>Loading bookings...</div>;

  return (
    <div className="view-booking-history">
      <h2>Booking History</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <div className="view-booking-history__list">
          {bookings.map((booking) => (
            <div key={booking.id} className="view-booking-history__item">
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

