export default function SiteLoading() {
  return (
    <div className="min-h-[75vh] w-full flex flex-col items-center justify-center bg-[#FFF9F2] px-4 pt-24 pb-16">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-[#E7D8C8]" />
          <div className="absolute inset-0 rounded-full border-4 border-t-[#E86F1D] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-sm font-semibold tracking-wide text-[#2B201A]">
            Loading...
          </p>
          <p className="text-xs text-[#2B201A]/60">
            Please wait while we prepare this section
          </p>
        </div>
      </div>
    </div>
  );
}
