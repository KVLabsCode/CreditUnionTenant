export default function AssetsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🎁</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Community Assets
          </h1>
          <p className="text-xl text-green-100">
            Discover the skills, gifts, and talents our community members offer
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              What are Community Assets?
            </h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                In Asset-Based Community Development (ABCD), we focus on the strengths, skills, 
                and resources that already exist in our community. Every person has gifts to share - 
                whether it's a practical skill, knowledge, time, or connections.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Types of Assets</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🛠️ Skills & Talents</h4>
                  <p className="text-sm">Practical abilities like carpentry, gardening, teaching, or cooking</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">📚 Knowledge</h4>
                  <p className="text-sm">Expertise in specific areas, local history, or professional experience</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">⏰ Time</h4>
                  <p className="text-sm">Volunteering time to help with projects or mentor others</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🤝 Connections</h4>
                  <p className="text-sm">Networks and relationships that can help connect people and resources</p>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon!</h3>
                <p className="text-gray-700">
                  We're building a directory where community members can share their assets and 
                  connect with others. This will help us discover the amazing talents and 
                  resources we have right here in Loughrea.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
