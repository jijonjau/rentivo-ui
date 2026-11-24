'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { UserProfile } from '../types/auth';
import { AuthService } from '../services/AuthService';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isError: boolean;
  refetchUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['my-profile'],
    queryFn: AuthService.FetchMyProfile,
    refetchOnWindowFocus: true,
  });

  return (
    <AuthContext.Provider
      value={{
        user: data?.payload ?? null,
        isLoading,
        isError,
        refetchUser: () => {
          void refetch();
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
