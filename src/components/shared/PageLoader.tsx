interface PageLoaderProps {
  message?: string;
  showMessage?: boolean;
}

export default function PageLoader({
  message = 'Loading...',
  showMessage = false,
}: PageLoaderProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-background)]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--color-border)] border-t-[var(--color-primary)]" />

        {showMessage && <p className="text-sm text-slate-500">{message}</p>}
      </div>
    </div>
  );
}
