'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Phone,
  Lock,
  Info,
} from 'lucide-react';
import FormInput from '@/src/components/shared/FormInput';
import Button from '@/src/components/shared/Button';
import Dropdown from '@/src/components/shared/Dropdown';
import { toast } from 'sonner';
import { AuthService } from '@/src/services/AuthService';
import { saveTemporaryAuthTokens } from '@/src/utils/saveAuthTokens';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { RegisterUserFormData } from '@/src/types/auth';

const accountTypes = [
  { label: 'Tenant', value: 'TENANT' },
  { label: 'Landlord', value: 'LANDLORD' },
  { label: 'Rental Agency', value: 'AGENCY' },
];

export default function Register() {
  const router = useRouter();

  const {
    control,
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterUserFormData>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      accountType: 'TENANT',
      acceptTerms: false,
    },
  });

  const selectedAccountType = useWatch({
    control,
    name: 'accountType',
  });

  const handleRegister = async (formData: RegisterUserFormData) => {
    try {
      const response = await AuthService.Register(formData);

      saveTemporaryAuthTokens(response.payload);
      toast.success(response.statusDesc || 'OTP sent successfully');
      router.push('/auth/otp');
    } catch {
      // Axios already displays the backend error toast.
    }
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left - Background Image */}
      <section
        className="hidden lg:flex sticky top-0 h-screen self-start relative bg-cover bg-center bg-no-repeat items-center justify-center p-12 xl:p-16"
        style={{
          backgroundImage: "url('/images/rentivo-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-white/20" />
      </section>

      {/* Right - Registration Form */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="flex lg:hidden justify-center mb-10">
            <Image
              src="/icons/rentivo-logo.svg"
              alt="Rentivo"
              width={150}
              height={100}
              className="w-36 h-auto"
            />
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <Link
              href="/auth/login"
              className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--color-secondary-text)] transition-colors hover:text-[var(--color-primary)]"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <h2 className="text-3xl font-bold text-[var(--color-text)]">
                Create Account
              </h2>

              <p className="mt-2 text-[var(--color-secondary-text)]">
                Join Rentivo and simplify your property experience.
              </p>
            </div>
          </div>

          {/* Registration Form */}
          <form className="space-y-5" onSubmit={handleSubmit(handleRegister)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Controller
                name="firstName"
                control={control}
                rules={{ required: 'First name is required.' }}
                render={({ field }) => (
                  <FormInput
                    label="First Name"
                    id="firstName"
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="First name"
                    autoComplete="given-name"
                    error={errors.firstName?.message}
                    leftIcon={<User size={18} />}
                  />
                )}
              />

              <Controller
                name="lastName"
                control={control}
                rules={{ required: 'Last name is required.' }}
                render={({ field }) => (
                  <FormInput
                    label="Last Name"
                    id="lastName"
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Last name"
                    autoComplete="family-name"
                    error={errors.lastName?.message}
                    leftIcon={<User size={18} />}
                  />
                )}
              />
            </div>

            <Controller
              name="email"
              control={control}
              rules={{ required: 'Email is required.' }}
              render={({ field }) => (
                <FormInput
                  label="Email"
                  id="email"
                  type="email"
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Email"
                  autoComplete="email"
                  error={errors.email?.message}
                  leftIcon={<Mail size={18} />}
                />
              )}
            />

            <Controller
              name="phone"
              control={control}
              rules={{ required: 'Phone number is required.' }}
              render={({ field }) => (
                <FormInput
                  label="Phone Number"
                  id="phone"
                  type="tel"
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Phone Number"
                  autoComplete="tel"
                  error={errors.phone?.message}
                  leftIcon={<Phone size={18} />}
                />
              )}
            />

            <Controller
              name="accountType"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="I want to register as"
                  id="accountType"
                  options={accountTypes}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Select account type"
                />
              )}
            />

            {selectedAccountType !== 'TENANT' && (
              <div className="flex gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3">
                <Info className="h-5 w-5 shrink-0 text-blue-600" />
                <p className="text-sm text-blue-800">
                  {selectedAccountType === 'AGENCY'
                    ? 'You will be registered as the agency owner and are responsible for the accuracy of all agency information, properties and documents submitted.'
                    : 'You will be registered as the landlord and are responsible for the accuracy of the property and account information submitted.'}
                </p>
              </div>
            )}

            <Controller
              name="password"
              control={control}
              rules={{ required: 'Password is required.' }}
              render={({ field }) => (
                <FormInput
                  label="Password"
                  id="password"
                  type="password"
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  error={errors.password?.message}
                  leftIcon={<Lock size={18} />}
                />
              )}
            />

            <Controller
              name="confirmPassword"
              control={control}
              rules={{
                required: 'Please confirm your password.',
                validate: (value) =>
                  value === getValues('password') || 'Passwords do not match.',
              }}
              render={({ field }) => (
                <FormInput
                  label="Confirm Password"
                  id="confirmPassword"
                  type="password"
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  error={errors.confirmPassword?.message}
                  leftIcon={<Lock size={18} />}
                />
              )}
            />

            <div>
              <label className="flex items-start gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  {...register('acceptTerms', {
                    required:
                      'You must accept the Terms of Use and Privacy Policy.',
                  })}
                  className="mt-1"
                />

                <span>
                  I agree to the{' '}
                  <Link href="/terms" className="text-blue-600 hover:underline">
                    Terms of Use
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/privacy-policy"
                    className="text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {errors.acceptTerms && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.acceptTerms.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              loading={isSubmitting}
              rightIcon={<ArrowRight size={18} />}
            >
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 border-t border-[var(--color-border)]" />
            <span className="text-sm text-slate-400">OR</span>
            <div className="flex-1 border-t border-[var(--color-border)]" />
          </div>

          {/* Google Login */}
          <p className="mb-3 text-center text-xs text-slate-500">
            Google registration creates a Tenant account by default. To register
            as a Landlord or Rental Agency, use the registration form above.
          </p>
          <Button
            variant="outline"
            fullWidth
            leftIcon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4 6v5h6.5c3.8-3.5 6.1-8.6 6.1-14.7z"
                />
                <path
                  fill="#34A853"
                  d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.5-5c-1.8 1.2-4.1 2-7 2-5.3 0-9.8-3.6-11.4-8.4H5.9v5.2C9.3 39.6 16.1 44 24 44z"
                />
                <path
                  fill="#FBBC05"
                  d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.9a20 20 0 0 0 0 18l6.7-5.2z"
                />
                <path
                  fill="#EA4335"
                  d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.8 29.5 4 24 4 16.1 4 9.3 8.4 5.9 15l6.7 5.2c1.6-4.8 6.1-8.4 11.4-8.4z"
                />
              </svg>
            }
          >
            Continue with Google
          </Button>

          {/* Login Link */}
          <p className="mt-8 text-center text-sm text-[var(--color-secondary-text)]">
            Already have an account?{' '}
            <Link
              href="/auth/login"
              className="font-semibold text-[var(--color-primary)] hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
