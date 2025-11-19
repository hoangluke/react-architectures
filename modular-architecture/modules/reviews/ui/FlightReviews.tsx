import { useState } from 'react';
import { useReviews } from '../model/useReviews';
import { formatDate } from '../../../shared/utils/formatters';
import './FlightReviews.css';

interface FlightReviewsProps {
  flightId: string;
  userId: string;
}

// UI component using module logic
export const FlightReviews = ({ flightId, userId }: FlightReviewsProps) => {
  const { reviews, loading, submitReview } = useReviews(flightId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = async () => {
    await submitReview({ userId, rating, comment });
    setComment('');
  };

  if (loading) return <div>Loading reviews...</div>;

  return (
    <div className="flight-reviews">
      <h3>Reviews</h3>
      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <div className="review-rating">{'⭐'.repeat(review.rating)}</div>
            <p>{review.comment}</p>
            <small>{formatDate(review.createdAt)}</small>
          </div>
        ))}
      </div>
      <div className="add-review">
        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write a review..."
        />
        <button onClick={handleSubmit}>Submit Review</button>
      </div>
    </div>
  );
};

