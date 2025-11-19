import { useState } from 'react';
import { useUser } from '../model/useUser';
import './UserProfile.css';

// UI component - logic separated
export const UserProfile = () => {
  const { user, loading, updateUserData } = useUser();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>No user found</div>;

  if (!editing && user) {
    setName(user.name);
    setEmail(user.email);
  }

  const handleSave = async () => {
    await updateUserData({ name, email });
    setEditing(false);
  };

  return (
    <div className="user-profile">
      <h2>Profile</h2>
      {editing ? (
        <div>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <button onClick={() => setEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
};

