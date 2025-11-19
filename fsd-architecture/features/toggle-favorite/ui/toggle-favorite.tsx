import { Button } from "../../../shared/ui/button";
import { useToggleFavorite } from "../model/use-toggle-favorite";
import "./toggle-favorite.css";

interface ToggleFavoriteProps {
  flightId: string;
  userId: string;
}

// Feature: Toggle Favorite - business capability
export const ToggleFavorite = ({ flightId, userId }: ToggleFavoriteProps) => {
  const { isFavorited, isLoading, toggle } = useToggleFavorite(
    flightId,
    userId
  );

  return (
    <Button onClick={toggle} disabled={isLoading}>
      {isFavorited ? "❤️" : "🤍"}
    </Button>
  );
};
