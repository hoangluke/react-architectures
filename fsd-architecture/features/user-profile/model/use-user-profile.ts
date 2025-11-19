import { useState, useEffect } from 'react';
import { userApi } from '../../../entities/user';
import type { User } from '../../../entities/user';

// Business logic for user profile feature
export const useUserProfile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    userApi
      .get()
      .then(setUser)
      .finally(() => setIsLoading(false));
  }, []);

  return { user, isLoading };
};

