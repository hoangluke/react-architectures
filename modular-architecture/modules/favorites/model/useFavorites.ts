import { useState, useEffect } from 'react';
import {
  addFavorite,
  removeFavorite,
  isFavorite as checkFavorite,
} from '../../../shared/services/favoriteService';

// Favorite logic encapsulated in module
export const useFavorites = (flightId: string, userId: string) => {
  const [favorited, setFavorited] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkFavorite(flightId, userId).then(setFavorited).finally(() => setLoading(false));
  }, [flightId, userId]);

  const toggleFavorite = async () => {
    if (favorited) {
      await removeFavorite(flightId, userId);
    } else {
      await addFavorite(flightId, userId);
    }
    setFavorited(!favorited);
  };

  return { favorited, loading, toggleFavorite };
};

