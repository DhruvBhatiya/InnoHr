"use client";

export default function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      
      <div className="flex flex-col items-center gap-4">
        
        <div className="w-16 h-16 bg-indigo-500 rounded-full animate-pulse"></div>

        <h2 className="text-xl font-bold text-gray-900">InnoHR</h2>
        <p className="text-gray-500 text-sm">Loading dashboard...</p>

      </div>

    </div>
  );
}