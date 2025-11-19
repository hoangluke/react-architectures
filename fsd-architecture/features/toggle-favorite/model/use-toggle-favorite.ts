import { useState, useEffect } from 'react';
import { favoriteApi } from '../../../entities/favorite';

// Business logic for toggle favorite feature
export const useToggleFavorite = (flightId: string, userId: string) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    favoriteApi
      .check(flightId, userId)
      .then(setIsFavorited)
      .finally(() => setIsLoading(false));
  }, [flightId, userId]);

  const toggle = async () => {
    setIsLoading(true);
    try {
      if (isFavorited) {
        await favoriteApi.remove(flightId, userId);
        setIsFavorited(false);
      } else {
        await favoriteApi.create(flightId, userId);
        setIsFavorited(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { isFavorited, isLoading, toggle };
};

