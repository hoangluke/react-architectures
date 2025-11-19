import { useState } from 'react';
import { priceAlertApi } from '../../../entities/price-alert';

// Business logic for create price alert feature
export const useCreatePriceAlert = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const createAlert = async (data: {
    origin: string;
    destination: string;
    targetPrice: number;
    userId: string;
  }) => {
    setIsLoading(true);
    try {
      await priceAlertApi.create(data);
      setIsSubmitted(true);
    } finally {
      setIsLoading(false);
    }
  };

  return { createAlert, isSubmitted, isLoading };
};

