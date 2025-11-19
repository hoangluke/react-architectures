import { UserProfile } from '../modules/user';
import { BookingHistory } from '../modules/booking-history';
import './ProfilePage.css';

// Page composes modules - clean separation
export const ProfilePage = () => {
  const userId = 'current-user'; // Would come from auth context

  return (
    <div className="profile-page">
      <UserProfile />
      <BookingHistory userId={userId} />
    </div>
  );
};

