import Image from 'next/image';

interface PageErrorProps {
  title?: string;
  message: string;
}

export default function PageError({
  title = 'Something went wrong',
  message,
}: PageErrorProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background)] px-6 text-center">
      <div className="mb-4">
        <Image
          src="/images/empty.svg"
          alt="No records found"
          width={300}
          height={260}
          priority
        />
      </div>

      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>

      <p className="mt-2 max-w-md text-sm text-slate-500">{message}</p>
    </div>
  );
}
