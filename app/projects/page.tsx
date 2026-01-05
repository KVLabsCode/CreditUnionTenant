export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Community Projects
          </h1>
          <p className="text-xl text-purple-100">
            See what we're building together in Loughrea
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Building Community Through Collaboration
            </h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Community projects are initiatives where neighbors come together to address shared 
                interests, solve problems, or create something new. By pooling our assets and 
                working together, we can accomplish things that would be impossible alone.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Examples of Community Projects</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 bg-purple-50 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🌱 Community Garden</h4>
                  <p className="text-sm">Transform unused spaces into productive gardens where neighbors can grow food together</p>
                </div>
                <div className="border-l-4 border-purple-500 bg-purple-50 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🎨 Local Arts Initiative</h4>
                  <p className="text-sm">Showcase local artists and bring culture and creativity to public spaces</p>
                </div>
                <div className="border-l-4 border-purple-500 bg-purple-50 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">👵 Neighbor Support Network</h4>
                  <p className="text-sm">Connect people who can help with those who need assistance - from grocery shopping to tech support</p>
                </div>
                <div className="border-l-4 border-purple-500 bg-purple-50 p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">📖 Skills Exchange</h4>
                  <p className="text-sm">Share knowledge through workshops where community members teach each other</p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon!</h3>
                <p className="text-gray-700">
                  We're developing a platform where you can browse active projects, see how to get 
                  involved, and propose new initiatives. Together, we can make Loughrea an even 
                  better place to live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
