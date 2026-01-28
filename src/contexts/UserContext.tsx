import { createContext, useContext, type ReactNode } from 'react';
import { type UserProfile, DEFAULT_USER_PROFILE } from '../types/user';

interface UserContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  // TODO: Load from Firebase/Firestore
  const profile: UserProfile = DEFAULT_USER_PROFILE;

  const updateProfile = (updates: Partial<UserProfile>) => {
    // TODO: Persist to Firebase/Firestore
    console.log('Profile update:', updates);
  };

  return (
    <UserContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
