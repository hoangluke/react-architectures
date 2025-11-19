import { useState } from 'react';
import { createPriceAlert } from '../../../shared/services/priceAlertService';

// Price alert logic encapsulated in module
export const usePriceAlerts = () => {
  const [submitted, setSubmitted] = useState(false);

  const createAlert = async (data: {
    origin: string;
    destination: string;
    targetPrice: number;
    userId: string;
  }) => {
    await createPriceAlert(data);
    setSubmitted(true);
  };

  return { submitted, createAlert };
};

