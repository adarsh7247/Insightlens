"use client";

export default function UploadBox({
  onFile,
}: {
  onFile: (file: File) => void;
}) {
  return (
    <section className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-gray-900">1. Data upload karo</h2>
      <p className="mt-1 text-sm text-gray-500">
        CSV file do, hum use database me rakh denge
      </p>
      <label className="mt-4 flex flex-1 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-10 text-center transition hover:border-emerald-500 hover:bg-emerald-50/50">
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
        <span className="font-medium text-gray-900">CSV file chuno</span>
        <span className="text-xs text-gray-500">Sirf .csv file chalegi</span>
        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFile(file);
          }}
        />
      </label>
    </section>
  );
}