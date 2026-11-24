import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';

type ButtonVariant = 'primary' | 'outline' | 'iconOnly';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  leftIcon,
  rightIcon,
  className = '',
  fullWidth = false,
  loading = false,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const baseStyles = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 hover:-translate-y-1 hover:scale-105 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] ${
    variant === 'iconOnly'
      ? ''
      : 'text-sm sm:text-base px-3 py-1.5 sm:px-4 sm:py-2'
  }`;

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-[var(--color-primary)] text-white shadow-sm hover:bg-blue-600 hover:shadow-md active:bg-blue-700 focus-visible:outline-blue-500 px-4 py-2',
    outline:
      'border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-blue-50 hover:border-blue-600 hover:shadow-sm active:bg-blue-100 focus-visible:outline-blue-500 px-4 py-2',
    iconOnly:
      'h-10 w-10 shrink-0 rounded-lg bg-transparent text-[var(--color-text)] hover:bg-slate-100 hover:text-[var(--color-primary)] active:bg-slate-200 focus-visible:outline-blue-500',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      aria-label={variant === 'iconOnly' ? props['aria-label'] : undefined}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <>
          <LoaderCircle size={18} className="animate-spin" />
          {variant !== 'iconOnly' && children}
        </>
      ) : (
        <>
          {variant !== 'iconOnly' && leftIcon}
          {variant !== 'iconOnly' && children}
          {variant !== 'iconOnly' && rightIcon}
          {variant === 'iconOnly' && (children ?? leftIcon ?? rightIcon)}
        </>
      )}
    </button>
  );
}
