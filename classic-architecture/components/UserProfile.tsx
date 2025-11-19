import { useState, useEffect } from 'react';
import { getUser, updateUser } from '../services/userService';
import { User } from '../types';
import './UserProfile.css';

export const UserProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // User logic mixed with UI - should be in a hook or service
  useEffect(() => {
    getUser().then(setUser).then(() => {
      if (user) {
        setName(user.name);
        setEmail(user.email);
      }
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!user) return;
    // Update logic also here
    await updateUser(user.id, { name, email });
    setUser({ ...user, name, email });
    setEditing(false);
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>No user found</div>;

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

