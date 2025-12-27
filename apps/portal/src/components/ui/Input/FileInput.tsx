"use client";

import { FC } from "react";

interface FileInputProps {
  label: string;
  accept?: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
}

export const FileInput: FC<FileInputProps> = ({
  label,
  accept = "*/*",
  file,
  onFileChange,
}) => {
  return (
    <div className="flex flex-col w-full">
      <label className="mb-1 text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type="file"
        accept={accept}
        onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
        className="
          border rounded-md px-3 py-2 text-sm
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      />

      {file && (
        <span className="mt-1 text-xs text-gray-600">
          Arquivo selecionado: {file.name}
        </span>
      )}
    </div>
  );
};
