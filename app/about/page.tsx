export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">ℹ️</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Our Platform
          </h1>
          <p className="text-xl text-indigo-100">
            Building a stronger Loughrea through Asset-Based Community Development
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* What is ABCD */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              What is Asset-Based Community Development?
            </h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Asset-Based Community Development (ABCD) is an approach that focuses on the strengths 
                and resources that already exist in our community, rather than focusing on problems 
                and deficits.
              </p>
              <p>
                Instead of asking "What's wrong with Loughrea?" we ask: "What's strong in Loughrea?"
              </p>
              <p>
                This platform helps us discover and connect those strengths - whether they're the 
                skills of individual residents, local businesses and institutions, physical spaces, 
                or the connections between people.
              </p>
            </div>
          </div>

          {/* Core Principles */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Core Principles
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                  💪
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Everyone Has Gifts</h3>
                  <p className="text-gray-600">
                    Every person in our community has talents, skills, and knowledge to contribute. 
                    No one is merely a recipient - we're all contributors.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                  🤝
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Relationships Matter</h3>
                  <p className="text-gray-600">
                    Strong communities are built on relationships between neighbors. When we know 
                    and trust each other, we can accomplish amazing things together.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                  🌱
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Start with What We Have</h3>
                  <p className="text-gray-600">
                    Rather than waiting for outside resources, we mobilize what's already here. 
                    This makes our community more resilient and self-reliant.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                  🎯
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Community-Driven</h3>
                  <p className="text-gray-600">
                    The community itself decides what matters and what to work on. Outside 
                    organizations support, but don't lead.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              How This Platform Works
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-indigo-500 pl-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">1. Discover</h3>
                <p className="text-gray-600">
                  Browse our business directory, explore community assets, and learn about the 
                  resources and talents available in Loughrea.
                </p>
              </div>

              <div className="border-l-4 border-indigo-500 pl-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">2. Connect</h3>
                <p className="text-gray-600">
                  Find people with skills you need, or offer your own abilities to help others. 
                  Attend community events and build relationships.
                </p>
              </div>

              <div className="border-l-4 border-indigo-500 pl-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">3. Collaborate</h3>
                <p className="text-gray-600">
                  Join existing community projects or start your own. Work together to make 
                  Loughrea an even better place to live.
                </p>
              </div>

              <div className="border-l-4 border-indigo-500 pl-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">4. Celebrate</h3>
                <p className="text-gray-600">
                  Share stories of success, recognize contributions, and celebrate what we've 
                  accomplished together.
                </p>
              </div>
            </div>
          </div>

          {/* Get Involved */}
          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Ready to Get Involved?
            </h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Whether you're looking for local services, want to share your skills, or 
              collaborate on community projects, there's a place for you here.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/businesses"
                className="px-6 py-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition-colors"
              >
                Explore Directory
              </a>
              <a
                href="/assets"
                className="px-6 py-3 bg-white text-indigo-600 border-2 border-indigo-600 rounded-md font-semibold hover:bg-indigo-50 transition-colors"
              >
                View Assets
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
