import { useState } from 'react';
import { usePriceAlerts } from '../model/usePriceAlerts';
import './PriceAlert.css';

interface PriceAlertProps {
  origin: string;
  destination: string;
  currentPrice: number;
  userId: string;
}

// UI component using module logic
export const PriceAlert = ({
  origin,
  destination,
  currentPrice,
  userId,
}: PriceAlertProps) => {
  const { submitted, createAlert } = usePriceAlerts();
  const [targetPrice, setTargetPrice] = useState(currentPrice);

  const handleSubmit = () => {
    createAlert({ origin, destination, targetPrice, userId });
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

