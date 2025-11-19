import { useState } from 'react';
import { createPriceAlert } from '../services/priceAlertService';
import './PriceAlert.css';

interface PriceAlertProps {
  origin: string;
  destination: string;
  currentPrice: number;
}

// Price alert logic - also used in SearchBar, FlightCard, etc.
export const PriceAlert = ({ origin, destination, currentPrice }: PriceAlertProps) => {
  const [targetPrice, setTargetPrice] = useState(currentPrice);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    // Alert creation logic here
    await createPriceAlert({
      origin,
      destination,
      targetPrice,
      userId: 'current-user', // Should come from context
    });
    setSubmitted(true);
  };

  if (submitted) {
    return <div className="price-alert">Alert created! We'll notify you.</div>;
  }

  return (
    <div className="price-alert">
      <h4>Set Price Alert</h4>
      <p>Current price: ${currentPrice}</p>
      <input
        type="number"
        value={targetPrice}
        onChange={(e) => setTargetPrice(Number(e.target.value))}
        placeholder="Target price"
      />
      <button onClick={handleSubmit}>Create Alert</button>
    </div>
  );
};

