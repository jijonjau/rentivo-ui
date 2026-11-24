'use client';

import {
  FieldPath,
  FieldValues,
  PathValue,
  UseFormRegister,
  UseFormSetValue,
} from 'react-hook-form';
import { FileText, Upload, X } from 'lucide-react';

interface DocUploadProps<T extends FieldValues> {
  label: string;
  description?: string;
  name: FieldPath<T>;
  register: UseFormRegister<T>;
  setValue: UseFormSetValue<T>;
  selectedFile?: FileList;
  error?: string;
  maxSize?: number;
  allowedTypes?: string[];
}

export default function DocUpload<T extends FieldValues>({
  label,
  description,
  name,
  register,
  setValue,
  selectedFile,
  error,
  maxSize = 5 * 1024 * 1024,
  allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'],
}: DocUploadProps<T>) {
  const registration = register(name, {
    validate: {
      fileType: (value) => {
        const files = value as FileList | undefined;

        if (!files?.length) return true;

        return (
          allowedTypes.includes(files[0].type) ||
          'Only PDF, JPG and PNG files are allowed.'
        );
      },
      fileSize: (value) => {
        const files = value as FileList | undefined;

        if (!files?.length) return true;

        return (
          files[0].size <= maxSize ||
          `File size must not exceed ${maxSize / (1024 * 1024)}MB.`
        );
      },
    },
  });

  const removeFile = () => {
    setValue(name, undefined as PathValue<T, typeof name>, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const file = selectedFile?.[0];

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      {description && <p className="text-sm text-slate-500">{description}</p>}

      <label
        htmlFor={String(name)}
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 p-6 text-center transition hover:border-blue-500"
      >
        <Upload className="mb-2 h-6 w-6 text-slate-500" />

        <span className="text-sm font-medium text-blue-600">
          Click to upload
        </span>

        <span className="mt-1 text-xs text-slate-500">
          PDF, JPG or PNG (max {maxSize / (1024 * 1024)}MB)
        </span>

        <input
          id={String(name)}
          type="file"
          accept={allowedTypes.join(',')}
          className="hidden"
          {...registration}
        />
      </label>

      {file && (
        <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
          <div className="flex min-w-0 items-center gap-2">
            <FileText className="h-5 w-5 shrink-0 text-blue-600" />

            <span className="truncate text-sm text-slate-700">{file.name}</span>
          </div>

          <button
            type="button"
            onClick={removeFile}
            className="text-slate-500 hover:text-red-600"
            aria-label="Remove file"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

// import { Upload, FileText, X } from 'lucide-react';
// import { UseFormRegisterReturn } from 'react-hook-form';

// interface DocUploadProps {
//   label: string;
//   description?: string;
//   id: string;
//   registration: UseFormRegisterReturn;
//   selectedFile?: FileList;
//   error?: string;
//   accept?: string;
//   maxSize?: number;
//   allowedTypes?: string[];
// }

// export default function DocUpload({
//   label,
//   description,
//   id,
//   registration,
//   selectedFile,
//   error,
//   accept = '.pdf,.jpg,.jpeg,.png',
//   maxSize = 5 * 1024 * 1024,
//   allowedTypes = [
//     'application/pdf',
//     'image/jpeg',
//     'image/png',
//   ],
// }: DocUploadProps) {
//   const file = selectedFile?.[0];

//   const handleRemove = (
//     event: React.MouseEvent<HTMLButtonElement>,
//   ) => {
//     event.preventDefault();
//     event.stopPropagation();

//     // Reset through the registered input's native element
//     const input = document.getElementById(id) as HTMLInputElement;
//     if (input) {
//       const dataTransfer = new DataTransfer();
//       input.files = dataTransfer.files;
//       input.dispatchEvent(new Event('change', { bubbles: true }));
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <div>
//         <h3 className="text-base font-semibold text-slate-900">
//           {label}
//         </h3>

//         {description && (
//           <p className="mt-1 text-sm text-slate-500">
//             {description}
//           </p>
//         )}
//       </div>

//       <div>
//         <label
//           htmlFor={id}
//           className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
//             error
//               ? 'border-red-300 bg-red-50/30'
//               : 'border-slate-300 hover:border-blue-500 hover:bg-blue-50/30'
//           }`}
//         >
//           {file ? (
//             <FileText size={28} className="text-blue-600" />
//           ) : (
//             <Upload size={28} className="text-blue-600" />
//           )}

//           <span className="mt-3 text-sm font-medium text-slate-800">
//             {file?.name || 'Click to upload your document'}
//           </span>

//           <span className="mt-1 text-xs text-slate-500">
//             PDF, JPG or PNG · Maximum 5MB
//           </span>
//         </label>

//         <input
//           id={id}
//           type="file"
//           accept={accept}
//           className="hidden"
//           {...registration}
//         />

//         {file && (
//           <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 p-3">
//             <div className="flex min-w-0 items-center gap-2">
//               <FileText size={18} className="shrink-0 text-blue-600" />
//               <span className="truncate text-sm text-slate-700">
//                 {file.name}
//               </span>
//             </div>

//             <button
//               type="button"
//               onClick={handleRemove}
//               className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-red-500"
//               aria-label="Remove document"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}

//         {error && (
//           <p className="mt-2 text-sm text-red-500">{error}</p>
//         )}
//       </div>
//     </div>
//   );
// }
