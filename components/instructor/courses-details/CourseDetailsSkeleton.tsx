// components/CourseDetailsSkeleton.js

export default function CourseDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-100 animate-pulse mt-24">
      {/* Top Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white border-b">
        <div className="h-12 w-48 bg-gray-300 rounded" />
        <div className="flex items-center gap-4">
          <div className="h-12 w-32 bg-gray-300 rounded" />
          <div className="h-12 w-32 bg-gray-300 rounded" />
          <div className="h-12 w-32 bg-gray-300 rounded" />
          <div className="h-12 w-32 bg-gray-300 rounded" />
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-[20%] bg-white border-r p-6 space-y-8 h-[100vh]">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-10 w-48 bg-gray-300 rounded text-end" />
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 space-y-6">
          <div className="h-6 w-64 bg-gray-300 rounded" />

          {/* Course Title Section */}
          <div className="bg-white p-6 border space-y-2 rounded-xl">
            <div className="flex justify-between">
              <div className="h-4 w-32 bg-gray-300 rounded" />
              <div className="h-4 w-12 bg-gray-300 rounded" />
            </div>
            <div className="h-4 w-48 bg-gray-300 rounded" />
          </div>

          {/* Course Description Section */}
          <div className="bg-white p-6 border space-y-4 rounded-xl">
            <div className="flex justify-between">
              <div className="h-4 w-48 bg-gray-300 rounded" />
              <div className="h-4 w-12 bg-gray-300 rounded" />
            </div>

            {/* Description Blocks */}
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div className="h-4 w-64 bg-gray-300 rounded mb-1" />
                <div className="h-3 w-full bg-gray-300 rounded mb-1" />
                <div className="h-3 w-5/6 bg-gray-300 rounded" />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
