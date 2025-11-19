import { ViewReviews } from '../../../features/view-reviews';
import { CreateReview } from '../../../features/create-review';
import './reviews-section.css';

interface ReviewsSectionProps {
  flightId: string;
  userId: string;
}

// Widget: Combines view and create review features
export const ReviewsSection = ({ flightId, userId }: ReviewsSectionProps) => {
  return (
    <div className="reviews-section">
      <ViewReviews flightId={flightId} />
      <CreateReview flightId={flightId} userId={userId} />
    </div>
  );
};

