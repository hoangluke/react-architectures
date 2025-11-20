import { useViewReviews } from "../model/use-view-reviews";
import { formatDate } from "../../../shared/lib/formatters";
import "./view-reviews.css";

interface ViewReviewsProps {
  flightId: string;
}

// Feature: View Reviews - business capability
export const ViewReviews = ({ flightId }: ViewReviewsProps) => {
  const { reviews, isLoading } = useViewReviews(flightId);

  if (isLoading) return <div>Loading reviews...</div>;

  return (
    <div className="view-reviews">
      <h3>Reviews</h3>
      <div className="view-reviews__list">
        {reviews.map((review) => (
          <div key={review.id} className="view-reviews__item">
            <div className="view-reviews__rating">
              {"⭐".repeat(review.rating)}
            </div>
            <p>{review.comment}</p>
            <small>{formatDate(review.createdAt)}</small>
          </div>
        ))}
      </div>
    </div>
  );
};
