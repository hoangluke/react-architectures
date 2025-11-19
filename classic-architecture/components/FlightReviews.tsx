import { useState, useEffect } from 'react';
import { getReviews, addReview } from '../services/reviewService';
import { Review } from '../types';
import { formatDate } from '../utils/formatters';
import './FlightReviews.css';

interface FlightReviewsProps {
  flightId: string;
}

// Review logic mixed with display - duplicated in other components
export const FlightReviews = ({ flightId }: FlightReviewsProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    // Fetch logic here
    getReviews(flightId).then(setReviews).finally(() => setLoading(false));
  }, [flightId]);

  const handleSubmit = async () => {
    // Submit logic also here
    const newReview = await addReview({
      flightId,
      userId: 'current-user', // Should come from context/auth
      rating,
      comment,
    });
    setReviews([...reviews, newReview]);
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

