// components/CourseDetailsSkeleton.js

export default function CourseDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-100 animate-pulse mt-20 sm:mt-24">
      {/* Top Navbar */}
      <nav className="flex flex-wrap justify-between items-center px-4 sm:px-6 py-4 bg-white border-b">
        <div className="h-10 w-40 sm:h-12 sm:w-48 bg-gray-300 rounded" />
        <div className="flex flex-wrap gap-3 sm:gap-4 mt-3 sm:mt-0">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 w-28 sm:h-12 sm:w-32 bg-gray-300 rounded" />
          ))}
        </div>
      </nav>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="hidden md:block md:w-[20%] bg-white border-r p-4 sm:p-6 space-y-6 h-auto md:h-[100vh]">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-8 sm:h-10 w-40 sm:w-48 bg-gray-300 rounded" />
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-10 space-y-6">
          <div className="h-5 sm:h-6 w-48 sm:w-64 bg-gray-300 rounded" />

          {/* Course Title Section */}
          <div className="bg-white p-4 sm:p-6 border space-y-2 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <div className="h-3 sm:h-4 w-24 sm:w-32 bg-gray-300 rounded" />
              <div className="h-3 sm:h-4 w-10 sm:w-12 bg-gray-300 rounded" />
            </div>
            <div className="h-3 sm:h-4 w-36 sm:w-48 bg-gray-300 rounded" />
          </div>

          {/* Course Description Section */}
          <div className="bg-white p-4 sm:p-6 border space-y-4 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <div className="h-3 sm:h-4 w-36 sm:w-48 bg-gray-300 rounded" />
              <div className="h-3 sm:h-4 w-10 sm:w-12 bg-gray-300 rounded" />
            </div>

            {/* Description Blocks */}
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div className="h-3 sm:h-4 w-48 sm:w-64 bg-gray-300 rounded mb-1" />
                <div className="h-2 sm:h-3 w-full bg-gray-300 rounded mb-1" />
                <div className="h-2 sm:h-3 w-5/6 bg-gray-300 rounded" />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
