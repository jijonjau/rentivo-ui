'use client';

import ActionDropdown from '@/src/components/dashboard/ui/ActionDropdown';
import DashboardHeader from '@/src/components/dashboard/ui/DashboardHeader';
import DataTable from '@/src/components/shared/DataTable/DataTable';
import PageError from '@/src/components/shared/PageError';
import PageHeader from '@/src/components/shared/PageHeader';
import PageLoader from '@/src/components/shared/PageLoader';
import StatusBadge from '@/src/components/shared/StatusBadge';
import { useAuth } from '@/src/context/AuthContext';
import { AgencyService } from '@/src/services/AgencyService';
import { TableColumn } from '@/src/types/table';
import { useQuery } from '@tanstack/react-query';
import { Eye, CheckCircle, Ban } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AgenciesPage() {
  const router = useRouter();
  const { user } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['agencies'],
    queryFn: () => AgencyService.FetchAgencies(),
    staleTime: 5 * 60 * 1000,
  });

  const handleView = (agency: AgencyResponse) => {
    console.log('View agency:', agency);
  };

  const handleApprove = (agency: AgencyResponse) => {
    console.log('Approve agency:', agency);
  };

  const handleDisable = (agency: AgencyResponse) => {
    console.log('Disable agency:', agency);
  };

  const columns: TableColumn<AgencyResponse>[] = [
    {
      key: 'agencyName',
      header: 'Agency',
      className: 'font-medium text-slate-800',
    },
    {
      key: 'registrationNumber',
      header: 'Registration No',
    },
    {
      key: 'email',
      header: 'Email',
    },
    {
      key: 'phoneNumber',
      header: 'Phone Number',
    },
    {
      key: 'physicalAddress',
      header: 'Physical Address',
    },
    {
      key: 'createdAt',
      header: 'Created At',
    },
    {
      key: 'status',
      header: 'Status',
      render: (agency) => <StatusBadge status={agency.status} />,
    },
  ];

  if (isLoading) {
    return <PageLoader message="Fetching agencies..." showMessage />;
  }

  if (isError || !data?.payload) {
    return (
      <PageError
        title="Unable to load agencies"
        message="Something went wrong while retrieving agencies. Please try again."
      />
    );
  }

  return (
    <>
      <DashboardHeader
        name={`${user?.firstName} ${user?.lastName}`}
        role={user?.role || 'NA'}
      />

      <div className="space-y-6 p-6">
        <PageHeader
          title="Agencies"
          description="View and manage agency information."
          showBackButton
        />
        <DataTable
          mode="detailed"
          columns={columns}
          data={Array.isArray(data) ? data : []}
          searchPlaceholder="Search agencies by name, registration number..."
          onFilter={() => console.log('Open filters')}
          onExport={() => console.log('Export agencies')}
          renderActions={(agency) => (
            <ActionDropdown
              items={[
                {
                  label: 'View Details',
                  icon: <Eye size={16} />,
                  onClick: () => handleView(agency),
                },
                ...(agency.status === 'Pending'
                  ? [
                      {
                        label: 'Approve Agency',
                        icon: <CheckCircle size={16} />,
                        onClick: () => handleApprove(agency),
                      },
                    ]
                  : []),
                {
                  label:
                    agency.status === 'Disabled'
                      ? 'Enable Agency'
                      : 'Disable Agency',
                  icon: <Ban size={16} />,
                  variant: 'danger',
                  onClick: () => handleDisable(agency),
                },
              ]}
            />
          )}
          emptyMessage="No agencies found."
        />
      </div>
    </>
  );
}
