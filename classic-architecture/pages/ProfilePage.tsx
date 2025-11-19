import { UserProfile } from '../components/UserProfile';
import { BookingHistory } from '../components/BookingHistory';
import './ProfilePage.css';

// Simple page but components have mixed concerns
export const ProfilePage = () => {
  return (
    <div className="profile-page">
      <UserProfile />
      <BookingHistory />
    </div>
  );
};

