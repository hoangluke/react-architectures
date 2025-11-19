import { useState, useEffect } from 'react';
import { reviewApi } from '../../../entities/review';
import type { Review } from '../../../entities/review';

// Business logic for view reviews feature
export const useViewReviews = (flightId: string) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    reviewApi
      .getByFlightId(flightId)
      .then(setReviews)
      .finally(() => setIsLoading(false));
  }, [flightId]);

  return { reviews, isLoading };
};

