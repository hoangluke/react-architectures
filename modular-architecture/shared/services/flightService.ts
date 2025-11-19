import type { Flight } from "../types";

export const searchFlights = async (params: {
  origin: string;
  destination: string;
  date: string;
}): Promise<Flight[]> => {
  const response = await fetch("/api/flights/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    throw new Error("Failed to search flights");
  }

  return response.json();
};

export const bookFlight = async (flightId: string) => {
  const response = await fetch(`/api/flights/${flightId}/book`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to book flight");
  }

  return response.json();
};

export const getFlightById = async (id: string): Promise<Flight> => {
  const response = await fetch(`/api/flights/${id}`);
  if (!response.ok) throw new Error("Failed to fetch flight");
  return response.json();
};
