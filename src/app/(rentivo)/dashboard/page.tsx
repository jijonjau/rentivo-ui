'use client';

import AgencyLandlordDashboard from '@/src/components/dashboard/AgencyLandlordDashboard';
import SuperAdminDashboard from '@/src/components/dashboard/SuperAdminDashboard';
import TenantDashboard from '@/src/components/dashboard/TenantDashboard';
import OnboardingModal from '@/src/components/shared/OnboardingModal';
import PageError from '@/src/components/shared/PageError';
import PageLoader from '@/src/components/shared/PageLoader';
import { useAuth } from '@/src/context/AuthContext';
import { AuthService } from '@/src/services/AuthService';
import { UserProfile } from '@/src/types/auth';
import { useQuery } from '@tanstack/react-query';

export interface DashboardProps {
  user: UserProfile;
}

export default function DashboardPage() {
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

  if (user.onboardingStatus.status === 'IN_PROGRESS') {
    return <OnboardingModal onboarding={user.onboardingStatus} />;
  }

  switch (user.accountType) {
    case 'SUPER_ADMIN':
      return <SuperAdminDashboard user={user} />;

    case 'AGENCY':
      return <AgencyLandlordDashboard user={user} />;

    case 'LANDLORD':
      return <AgencyLandlordDashboard user={user} />;

    case 'TENANT':
      return <TenantDashboard user={user} />;

    default:
      return (
        <PageError
          title="Access Denied"
          message="You don't have the required account type to access this dashboard."
        />
      );
  }
}
