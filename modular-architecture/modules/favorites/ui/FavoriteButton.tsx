import { useFavorites } from '../model/useFavorites';
import './FavoriteButton.css';

interface FavoriteButtonProps {
  flightId: string;
  userId: string;
}

// UI component using module logic
export const FavoriteButton = ({ flightId, userId }: FavoriteButtonProps) => {
  const { favorited, loading, toggleFavorite } = useFavorites(flightId, userId);

  return (
    <button className="favorite-button" onClick={toggleFavorite} disabled={loading}>
      {favorited ? '❤️' : '🤍'}
    </button>
  );
};

