'use client';

import { useRouter } from 'next/navigation';
import { Building2, House, CheckCircle2, ArrowRight } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';
import { OnboardingStatusResponse } from '@/src/types/auth';

interface OnboardingModalProps {
  onboarding: OnboardingStatusResponse;
}

export default function OnboardingModal({ onboarding }: OnboardingModalProps) {
  const router = useRouter();

  const onboardingSteps = {
    CREATE_AGENCY: {
      icon: Building2,
      title: 'Set up your agency',
      description:
        'Tell us about your agency to get started. Add your agency details so you can manage your property portfolio.',
      buttonText: 'Create Agency',
      route: '/dashboard/agencies/new',
    },
    ADD_PROPERTY: {
      icon: House,
      title: 'Add your first property',
      description:
        'You are almost there! Add your first property to start managing your properties and tenants.',
      buttonText: 'Add Property',
      route: '/dashboard/properties/new',
    },
    COMPLETED: {
      icon: CheckCircle2,
      title: 'You are all set!',
      description:
        'Your onboarding is complete. You can now access your dashboard and start managing your account.',
      buttonText: 'Continue to Dashboard',
      route: '/dashboard',
    },
  };

  const step = onboardingSteps[onboarding.nextStep];
  const Icon = step.icon;

  const handleContinue = () => {
    router.push(step.route);
  };

  return (
    <Modal
      isOpen={true}
      onClose={() => {}}
      showCloseButton={false}
      className="w-full max-w-md"
    >
      <div className="px-6 py-8 text-center">
        {/* Icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Icon size={32} strokeWidth={1.8} />
        </div>

        {/* Content */}
        <h2 className="text-xl font-semibold text-slate-900">{step.title}</h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
          {step.description}
        </p>

        {/* Progress - step counter (removed for now)*/}
        {/* {onboarding.nextStep !== 'COMPLETED' && (
          <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
            <span>
              {onboarding.nextStep === 'CREATE_AGENCY'
                ? 'Step 1 of 2'
                : 'Step 2 of 2'}
            </span>
          </div>
        )} */}

        {/* Action */}
        <Button
          fullWidth
          className="mt-7"
          rightIcon={<ArrowRight size={18} />}
          onClick={handleContinue}
        >
          {step.buttonText}
        </Button>
      </div>
    </Modal>
  );
}
