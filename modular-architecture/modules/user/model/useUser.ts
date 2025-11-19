import { useState, useEffect } from 'react';
import { getUser, updateUser } from '../../../shared/services/userService';
import type { User } from '../../../shared/types';

// User logic encapsulated in module
export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser().then(setUser).finally(() => setLoading(false));
  }, []);

  const updateUserData = async (data: Partial<User>) => {
    if (!user) return;
    const updated = await updateUser(user.id, data);
    setUser(updated);
    return updated;
  };

  return { user, loading, updateUserData };
};

