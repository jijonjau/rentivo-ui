'use client';

import { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import { AuthService } from '@/src/services/AuthService';
import PageLoader from '@/src/components/shared/PageLoader';
import PageError from '@/src/components/shared/PageError';
import { AuthProvider, useAuth } from '@/src/context/AuthContext';

function DashboardContent({ children }: { children: ReactNode }) {
  const router = useRouter();

  const { user, isLoading, isError } = useAuth();

  if (isLoading) {
    return <PageLoader message="Loading your dashboard..." showMessage />;
  }

  if (isError || !user) {
    return (
      <PageError
        title="Unable to load your profile"
        message="Something went wrong while retrieving your profile. Please try again."
      />
    );
  }

  const handleLogout = async () => {
    try {
      await AuthService.Logout();
    } catch {
      // Continue with local cleanup.
    } finally {
      sessionStorage.removeItem('otpToken');
      sessionStorage.removeItem('passwordResetToken');

      router.push('/auth/login');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar permissions={user.permissions} onLogout={handleLogout} />

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  );
}
