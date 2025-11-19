import type { Review } from "../types";

export const getReviews = async (flightId: string): Promise<Review[]> => {
  const response = await fetch(`/api/reviews?flightId=${flightId}`);
  if (!response.ok) throw new Error("Failed to fetch reviews");
  return response.json();
};

export const addReview = async (data: {
  flightId: string;
  userId: string;
  rating: number;
  comment: string;
}): Promise<Review> => {
  const response = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to add review");
  return response.json();
};
