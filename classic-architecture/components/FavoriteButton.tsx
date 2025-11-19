import { useState, useEffect } from "react";
import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "../services/favoriteService";
import "./FavoriteButton.css";

interface FavoriteButtonProps {
  flightId: string;
  userId: string;
}

// Favorite logic scattered - also exists in FlightCard, UserFavorites, etc.
export const FavoriteButton = ({ flightId, userId }: FavoriteButtonProps) => {
  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check favorite logic duplicated
    isFavorite(flightId, userId)
      .then(setFavorited)
      .finally(() => setLoading(false));
  }, [flightId, userId]);

  const handleToggle = async () => {
    // Toggle logic also here
    if (favorited) {
      await removeFavorite(flightId);
    } else {
      await addFavorite(flightId, userId);
    }
    setFavorited(!favorited);
  };

  return (
    <button
      className="favorite-button"
      onClick={handleToggle}
      disabled={loading}
    >
      {favorited ? "❤️" : "🤍"}
    </button>
  );
};
