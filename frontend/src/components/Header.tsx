export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-lg font-bold text-white">
            I
          </div>
          <div className="leading-tight">
            <p className="font-bold text-gray-900">InsightLens</p>
            <p className="text-xs text-gray-500">AI Data Analyst Agent</p>
          </div>
        </div>
        <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Backend connected
        </span>
      </div>
    </header>
  );
}