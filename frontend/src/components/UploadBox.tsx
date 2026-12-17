"use client";

import { useState } from "react";

// Upload card: lets the user choose a CSV file and confirms the upload.
export default function UploadBox({
  onFile,
}: {
  onFile: (file: File) => void;
}) {
  // Name of the uploaded file, empty before upload.
  const [uploadedName, setUploadedName] = useState("");

  return (
    <section className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-gray-900">1. Upload your data</h2>
      <p className="mt-1 text-sm text-gray-500">
        Give a CSV file, we will store it in the database
      </p>
      <label
        className={`mt-4 flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-10 text-center transition ${
          uploadedName
            ? "border-emerald-500 bg-emerald-50/60"
            : "border-gray-300 hover:border-emerald-500 hover:bg-emerald-50/50"
        }`}
      >
        {uploadedName ? (
          <>
            {/* Green tick shown after a successful upload. */}
            <svg
              className="h-10 w-10 text-emerald-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium text-gray-900">{uploadedName}</span>
            <span className="text-xs font-medium text-emerald-700">
              Uploaded successfully. Click to change file
            </span>
          </>
        ) : (
          <>
            {/* Upload icon shown before any file is chosen. */}
            <svg
              className="h-10 w-10 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <span className="font-medium text-gray-900">Choose CSV file</span>
            <span className="text-xs text-gray-500">
              Only .csv files are supported
            </span>
          </>
        )}
        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setUploadedName(file.name);
              onFile(file);
            }
          }}
        />
      </label>
    </section>
  );
}