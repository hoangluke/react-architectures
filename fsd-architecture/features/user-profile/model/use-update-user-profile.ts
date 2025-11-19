import { useState } from 'react';
import { userApi } from '../../../entities/user';
import type { User } from '../../../entities/user';

// Business logic for updating user profile
export const useUpdateUserProfile = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateProfile = async (data: Partial<User>) => {
    setIsLoading(true);
    try {
      // Would need userId from context/auth
      const userId = 'current-user';
      return await userApi.update(userId, data);
    } finally {
      setIsLoading(false);
    }
  };

  return { updateProfile, isLoading };
};

