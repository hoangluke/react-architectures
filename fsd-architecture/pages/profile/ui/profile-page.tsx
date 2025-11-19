import { UserProfile } from '../../../features/user-profile';
import { ViewBookingHistory } from '../../../features/view-booking-history';
import './profile-page.css';

// Page: Top-level composition
export const ProfilePage = () => {
  const userId = 'current-user'; // Would come from auth context

  return (
    <div className="profile-page">
      <UserProfile />
      <ViewBookingHistory userId={userId} />
    </div>
  );
};

