import { FlightCardWithActions } from "../../flight-card-with-actions";
import type { Flight } from "../../../entities/flight";
import "./flight-list.css";

interface FlightListProps {
  flights: Flight[];
  userId?: string;
}

// Widget: Composite UI block combining entities and features
export const FlightList = ({ flights, userId }: FlightListProps) => {
  if (!userId) {
    // Fallback to simple FlightCard if no user
    return (
      <div className="flight-list">
        {flights.map((flight) => (
          <div key={flight.id} className="flight-list__item">
            <FlightCardWithActions flight={flight} userId={userId || "guest"} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flight-list">
      {flights.map((flight) => (
        <div key={flight.id} className="flight-list__item">
          <FlightCardWithActions flight={flight} userId={userId} />
        </div>
      ))}
    </div>
  );
};
