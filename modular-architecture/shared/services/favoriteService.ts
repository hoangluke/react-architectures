import type { Favorite } from "../types";

export const addFavorite = async (
  flightId: string,
  userId: string
): Promise<Favorite> => {
  const response = await fetch("/api/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ flightId, userId }),
  });
  if (!response.ok) throw new Error("Failed to add favorite");
  return response.json();
};

export const removeFavorite = async (flightId: string): Promise<void> => {
  const response = await fetch(`/api/favorites/${flightId}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to remove favorite");
};

export const isFavorite = async (
  flightId: string,
  userId: string
): Promise<boolean> => {
  const response = await fetch(
    `/api/favorites/check?flightId=${flightId}&userId=${userId}`
  );
  if (!response.ok) return false;
  const data = await response.json();
  return data.isFavorite;
};

export const getFavorites = async (userId: string): Promise<Favorite[]> => {
  const response = await fetch(`/api/favorites?userId=${userId}`);
  if (!response.ok) throw new Error("Failed to fetch favorites");
  return response.json();
};
