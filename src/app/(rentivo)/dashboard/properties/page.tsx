'use client';

import ActionDropdown from '@/src/components/dashboard/ui/ActionDropdown';
import DashboardHeader from '@/src/components/dashboard/ui/DashboardHeader';
import DataTable from '@/src/components/shared/DataTable/DataTable';
import PageError from '@/src/components/shared/PageError';
import PageHeader from '@/src/components/shared/PageHeader';
import PageLoader from '@/src/components/shared/PageLoader';
import StatusBadge from '@/src/components/shared/StatusBadge';
import { useAuth } from '@/src/context/AuthContext';
import { PropertyService } from '@/src/services/PropertyService';
import { TableColumn } from '@/src/types/table';
import { useQuery } from '@tanstack/react-query';
import { Eye, Ban } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PropertiesPage() {
  const router = useRouter();
  const { user } = useAuth();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['properties'],
    queryFn: () => PropertyService.FetchAllProperties(),
    staleTime: 5 * 60 * 1000,
  });
  const handleView = (property: propertyResponse) =>
    console.log('View property:', property);

  const handleDisable = (property: propertyResponse) =>
    console.log('Toggle property status:', property);

  const columns: TableColumn<propertyResponse>[] = [
    {
      key: 'name',
      header: 'Property',
      className: 'font-medium text-slate-800',
    },
    { key: 'location', header: 'Location' },
    { key: 'units', header: 'Total Units' },
    { key: 'occupiedUnits', header: 'Occupied Units' },
    { key: 'landlord', header: 'Landlord' },
    { key: 'dateAdded', header: 'Date Added' },
    {
      key: 'status',
      header: 'Status',
      render: (property) => <StatusBadge status={property.status} />,
    },
  ];

  if (isLoading) {
    return <PageLoader message="Fetching properties..." showMessage />;
  }

  if (isError || !data?.payload) {
    return (
      <PageError
        title="Unable to load properties"
        message="Something went wrong while retrieving properties. Please try again."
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
          title="Properties"
          description="View and manage properties registered on the Rentivo platform."
          showBackButton
        />

        <DataTable
          mode="detailed"
          columns={columns}
          data={Array.isArray(data) ? data : []}
          searchPlaceholder="Search properties by name, location..."
          onFilter={() => console.log('Open filters')}
          onExport={() => console.log('Export properties')}
          renderActions={(property) => (
            <ActionDropdown
              items={[
                {
                  label: 'View Details',
                  icon: <Eye size={16} />,
                  onClick: () => handleView(property),
                },
                {
                  label:
                    property.status === 'Disabled'
                      ? 'Enable Property'
                      : 'Disable Property',
                  icon: <Ban size={16} />,
                  variant: 'danger',
                  onClick: () => handleDisable(property),
                },
              ]}
            />
          )}
          emptyMessage="No properties found."
        />
      </div>
    </>
  );
}
