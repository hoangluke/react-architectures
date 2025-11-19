import { Button } from "../../../shared/ui/button";
import { useCreateBooking } from "../model/use-create-booking";
import "./booking-flow.css";

interface BookingFlowProps {
  flightId: string;
}

// Feature: Booking Flow - business capability
export const BookingFlow = ({ flightId }: BookingFlowProps) => {
  const { createBooking, isLoading } = useCreateBooking();

  const handleBook = () => {
    createBooking(flightId);
  };

  return (
    <div className="booking-flow">
      <Button onClick={handleBook} disabled={isLoading}>
        {isLoading ? "Booking..." : "Book Now"}
      </Button>
    </div>
  );
};
