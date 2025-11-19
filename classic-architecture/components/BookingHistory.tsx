import { useState, useEffect } from "react";
import { getBookings } from "../services/bookingService";
import { Booking } from "../types";
import "./BookingHistory.css";

// Booking history logic - similar patterns scattered across components
export const BookingHistory = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch logic duplicated pattern
    getBookings("current-user")
      .then(setBookings)
      .finally(() => setLoading(false));
  }, []);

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
