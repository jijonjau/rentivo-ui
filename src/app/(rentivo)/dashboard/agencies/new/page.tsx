'use client';

import { useRouter } from 'next/navigation';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Building2, Mail, MapPin, Phone, Hash, ArrowRight } from 'lucide-react';
import DashboardHeader from '@/src/components/dashboard/ui/DashboardHeader';
import PageHeader from '@/src/components/shared/PageHeader';
import FormInput from '@/src/components/shared/FormInput';
import Button from '@/src/components/shared/Button';
import { useAuth } from '@/src/context/AuthContext';
import DocUpload from '@/src/components/shared/DocUpload';
import { AgencyService } from '@/src/services/AgencyService';
import { useQueryClient } from '@tanstack/react-query';

export default function CreateAgency() {
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateAgencyFormData>({
    defaultValues: {
      agencyName: '',
      registrationNumber: '',
      email: '',
      phoneNumber: '',
      physicalAddress: '',
    },
  });

  const selectedFile = useWatch({
    control,
    name: 'registrationDocument',
  });

  const handleCreateAgency = async (formData: CreateAgencyFormData) => {
    const agency = {
      agencyName: formData.agencyName,
      registrationNumber: formData.registrationNumber,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      physicalAddress: formData.physicalAddress,
    };

    const payload = new FormData();

    payload.append('agency', JSON.stringify(agency));
    payload.append('registrationDocument', formData.registrationDocument[0]);

    try {
      await AgencyService.CreateAgency(payload);

      // Refresh the user's onboarding status.
      await queryClient.invalidateQueries({
        queryKey: ['my-profile'],
      });

      // Continue to property onboarding.
      router.push('/dashboard');
    } catch {
      // Axios interceptor handles the error notification.
    }
  };

  return (
    <>
      <DashboardHeader
        name={`${user?.firstName} ${user?.lastName}`}
        role={user?.role || 'NA'}
      />

      <div className="space-y-6 p-6">
        <PageHeader
          title="Create your agency"
          description="Provide your agency information to get started with property management."
          showBackButton
        />

        <div className="mx-auto max-w-3xl">
          <form
            onSubmit={handleSubmit(handleCreateAgency)}
            className="space-y-6"
          >
            {/* Agency Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Agency Information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your registered agency details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Controller
                  name="agencyName"
                  control={control}
                  rules={{
                    required: 'Agency name is required.',
                  }}
                  render={({ field }) => (
                    <FormInput
                      label="Agency Name"
                      id="agencyName"
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="e.g. Rentivo Properties"
                      error={errors.agencyName?.message}
                      leftIcon={<Building2 size={18} />}
                    />
                  )}
                />

                <Controller
                  name="registrationNumber"
                  control={control}
                  rules={{
                    required: 'Registration number is required.',
                  }}
                  render={({ field }) => (
                    <FormInput
                      label="Registration Number"
                      id="registrationNumber"
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="e.g. PVT-123456"
                      error={errors.registrationNumber?.message}
                      leftIcon={<Hash size={18} />}
                    />
                  )}
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Contact Information
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  How can people reach your agency?
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: 'Email address is required.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email address.',
                    },
                  }}
                  render={({ field }) => (
                    <FormInput
                      label="Official Email Address"
                      id="email"
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="info@agency.com"
                      error={errors.email?.message}
                      leftIcon={<Mail size={18} />}
                    />
                  )}
                />

                <Controller
                  name="phoneNumber"
                  control={control}
                  rules={{
                    required: 'Phone number is required.',
                  }}
                  render={({ field }) => (
                    <FormInput
                      label="Phone Number"
                      id="phoneNumber"
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="0712345678"
                      error={errors.phoneNumber?.message}
                      leftIcon={<Phone size={18} />}
                    />
                  )}
                />
              </div>

              <Controller
                name="physicalAddress"
                control={control}
                rules={{
                  required: 'Physical address is required.',
                }}
                render={({ field }) => (
                  <FormInput
                    label="Physical Address"
                    id="physicalAddress"
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="e.g. Westlands, Nairobi"
                    error={errors.physicalAddress?.message}
                    leftIcon={<MapPin size={18} />}
                  />
                )}
              />
            </div>

            <DocUpload<CreateAgencyFormData>
              label="Registration Documents"
              description="Upload your agency registration certificate."
              name="registrationDocument"
              register={register}
              setValue={setValue}
              selectedFile={selectedFile}
              error={errors.registrationDocument?.message}
            />

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                type="button"
                onClick={() => router.back()}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                loading={isSubmitting}
                disabled={isSubmitting}
                rightIcon={<ArrowRight size={18} />}
              >
                Create Agency
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
