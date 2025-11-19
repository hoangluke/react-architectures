import { useState, useEffect } from 'react';
import { getReviews, addReview } from '../../../shared/services/reviewService';
import type { Review } from '../../../shared/types';

// Review logic encapsulated in module
export const useReviews = (flightId: string) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReviews(flightId).then(setReviews).finally(() => setLoading(false));
  }, [flightId]);

  const submitReview = async (data: {
    userId: string;
    rating: number;
    comment: string;
  }) => {
    const newReview = await addReview({
      flightId,
      ...data,
    });
    setReviews([...reviews, newReview]);
    return newReview;
  };

  return { reviews, loading, submitReview };
};

