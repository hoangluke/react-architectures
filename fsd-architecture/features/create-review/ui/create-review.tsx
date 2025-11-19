import { useState } from "react";
import { Button } from "../../../shared/ui/button";
import { Input } from "../../../shared/ui/input";
import { useCreateReview } from "../model/use-create-review";
import "./create-review.css";

interface CreateReviewProps {
  flightId: string;
  userId: string;
}

// Feature: Create Review - business capability
export const CreateReview = ({ flightId, userId }: CreateReviewProps) => {
  const { createReview, isLoading } = useCreateReview(flightId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    await createReview({ userId, rating, comment });
    setComment("");
  };

  return (
    <div className="create-review">
      <Input
        type="number"
        value={rating.toString()}
        onChange={(e) => setRating(Number(e.target.value))}
        min={1}
        max={5}
      />
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a review..."
        className="create-review__textarea"
      />
      <Button onClick={handleSubmit} disabled={isLoading}>
        Submit Review
      </Button>
    </div>
  );
};
