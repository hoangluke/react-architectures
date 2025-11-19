import { useState } from 'react';
import { reviewApi } from '../../../entities/review';

// Business logic for create review feature
export const useCreateReview = (flightId: string) => {
  const [isLoading, setIsLoading] = useState(false);

  const createReview = async (data: {
    userId: string;
    rating: number;
    comment: string;
  }) => {
    setIsLoading(true);
    try {
      return await reviewApi.create({
        flightId,
        ...data,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { createReview, isLoading };
};

