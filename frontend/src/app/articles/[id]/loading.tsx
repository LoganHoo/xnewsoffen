export default function Loading() {
  return (
    <div className="min-h-screen bg-cyan-50">
      {/* Navigation Skeleton */}
      <header className="bg-white shadow fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="h-10 bg-gray-200 rounded-lg w-32 animate-pulse"></div>
          </div>
        </div>
      </header>
      
      {/* Main Content Skeleton */}
      <main className="max-w-4xl mx-auto px-4 py-8 pt-24">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12 animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-full mb-6"></div>
          
          <div className="flex flex-wrap gap-4 text-sm mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
          </div>
          
          <div className="h-64 md:h-80 bg-gray-200 rounded-lg mb-8 animate-pulse"></div>
          
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
          </div>
        </div>
      </main>
    </div>
  );
}