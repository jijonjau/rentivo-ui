export type AccountType = 'SUPER_ADMIN' | 'TENANT' | 'LANDLORD' | 'AGENCY';

export type AuthTokenType = 'access' | 'otp' | 'passwordReset' | 'refresh';

export type OnboardingStep = 'CREATE_AGENCY' | 'ADD_PROPERTY' | 'COMPLETED';

export interface OnboardingStatusResponse {
  status: 'IN_PROGRESS' | 'COMPLETED';
  agencyCreated: boolean;
  propertyAdded: boolean;
  nextStep: OnboardingStep;
}

export type OtpTokenPayload = {
  sub: string;
  type: 'LOGIN_OTP' | 'REGISTER_OTP' | 'PASSWORD_RESET_OTP';
  exp: number;
};

export type ApiResponse<T> = {
  status: number;
  statusDesc: string;
  responseDateTime: string;
  payload: T;
};

export type AuthResponse = {
  otpToken?: string;
  passwordResetToken?: string;
  accessToken?: string;
  refreshToken?: string;
  expiresIn: number;
};

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  accountType: AccountType;
  role: string;
  onboardingStatus: OnboardingStatusResponse;
  verified: boolean;
  status: string;
  permissions: string[];
}

export interface RegisterUserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  accountType: AccountType;
  acceptTerms: boolean;
}

export type LoginRequest = {
  email: string;
  password: string;
};

export type VerifyOtpRequest = {
  otp: string;
};

export type ResetPasswordRequest = {
  newPassword: string;
};

export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
};
