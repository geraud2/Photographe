// src/context/UserContext.tsx
import { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  ville: string;
  avatar: string;
  specialites: string[];
  noteGlobale: number;
  missionsRealisees: number;
  kycVerified: boolean;
  publicVisible: boolean;
}

interface UserContextType {
  user: User;
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
}

const defaultUser: User = {
  id: '1',
  nom: 'Dupont',
  prenom: 'Jean',
  email: 'jean.dupont@example.com',
  telephone: '+33 6 12 34 56 78',
  ville: 'Paris, France',
  avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  specialites: ['Immobilier', 'Architecture', 'Corporate'],
  noteGlobale: 4.8,
  missionsRealisees: 142,
  kycVerified: false,
  publicVisible: true,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(defaultUser);

  const updateUser = (updates: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{ user, setUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}