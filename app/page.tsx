import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Welcome to Loughrea Community
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-2">
            Building Stronger Communities Together
          </p>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            A platform based on Asset-Based Community Development (ABCD) principles. 
            Share your gifts, connect with neighbors, and build meaningful projects together.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Explore Our Community
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Business Directory */}
            <Link 
              href="/businesses"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Business Directory</h3>
              <p className="text-gray-600 mb-4">
                Discover 340+ local businesses, services, and attractions on an interactive map. 
                Find schools, churches, clinics, recreation centers, and more.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                Explore Directory
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Assets */}
            <Link 
              href="/assets"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">🎁</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Community Assets</h3>
              <p className="text-gray-600 mb-4">
                Discover the skills, gifts, and talents our community members offer. 
                Everyone has something valuable to contribute.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                View Assets
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Projects */}
            <Link 
              href="/projects"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Community Projects</h3>
              <p className="text-gray-600 mb-4">
                See what we're building together. Join existing projects or start your own 
                initiative to make our community better.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                Browse Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Stories */}
            <Link 
              href="/stories"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">📖</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Community Stories</h3>
              <p className="text-gray-600 mb-4">
                Read inspiring stories from our community members. Share experiences, 
                celebrate successes, and learn from each other.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                Read Stories
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Events */}
            <Link 
              href="/events"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Community Events</h3>
              <p className="text-gray-600 mb-4">
                Join upcoming community events and gatherings. Connect with neighbors 
                and participate in local activities.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                View Events
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* About */}
            <Link 
              href="/about"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">ℹ️</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">About ABCD</h3>
              <p className="text-gray-600 mb-4">
                Learn about Asset-Based Community Development and how we're building 
                a stronger Loughrea together.
              </p>
              <div className="text-blue-600 font-medium flex items-center gap-2">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Join Our Community
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Whether you're looking for local services, want to share your skills, or 
            collaborate on community projects, there's a place for you here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/businesses"
              className="px-8 py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors"
            >
              Explore Directory
            </Link>
            <Link
              href="/assets"
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-md font-semibold hover:bg-blue-50 transition-colors"
            >
              View Community Assets
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Loughrea Community Platform
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Building on strengths, sharing gifts, creating connections
          </p>
        </div>
      </footer>
    </div>
  );
}
