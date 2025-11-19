import { useState } from 'react';
import { Button } from '../../../../shared/ui/button';
import { Input } from '../../../../shared/ui/input';
import { useUpdateUserProfile } from '../model/use-update-user-profile';
import { useUserProfile } from '../model/use-user-profile';
import './user-profile.css';

// Feature: User Profile - business capability
export const UserProfile = () => {
  const { user, isLoading } = useUserProfile();
  const { updateProfile } = useUpdateUserProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (isLoading) return <div>Loading...</div>;
  if (!user) return <div>No user found</div>;

  if (!editing && user) {
    setName(user.name);
    setEmail(user.email);
  }

  const handleSave = async () => {
    await updateProfile({ name, email });
    setEditing(false);
  };

  return (
    <div className="user-profile">
      <h2>Profile</h2>
      {editing ? (
        <div>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={() => setEditing(false)}>Cancel</Button>
        </div>
      ) : (
        <div>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <Button onClick={() => setEditing(true)}>Edit</Button>
        </div>
      )}
    </div>
  );
};

