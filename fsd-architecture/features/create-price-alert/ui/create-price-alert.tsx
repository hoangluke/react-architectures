import { useState } from "react";
import { Button } from "../../../shared/ui/button";
import { Input } from "../../../shared/ui/input";
import { useCreatePriceAlert } from "../model/use-create-price-alert";
import "./create-price-alert.css";

interface CreatePriceAlertProps {
  origin: string;
  destination: string;
  currentPrice: number;
  userId: string;
}

// Feature: Create Price Alert - business capability
export const CreatePriceAlert = ({
  origin,
  destination,
  currentPrice,
  userId,
}: CreatePriceAlertProps) => {
  const { createAlert, isSubmitted, isLoading } = useCreatePriceAlert();
  const [targetPrice, setTargetPrice] = useState(currentPrice);

  const handleSubmit = () => {
    createAlert({ origin, destination, targetPrice, userId });
  };

  if (isSubmitted) {
    return (
      <div className="create-price-alert">Alert created! We'll notify you.</div>
    );
  }

  return (
    <div className="create-price-alert">
      <h4>Set Price Alert</h4>
      <p>Current price: ${currentPrice}</p>
      <Input
        type="number"
        value={targetPrice.toString()}
        onChange={(e) => setTargetPrice(Number(e.target.value))}
        placeholder="Target price"
      />
      <Button onClick={handleSubmit} disabled={isLoading}>
        Create Alert
      </Button>
    </div>
  );
};
