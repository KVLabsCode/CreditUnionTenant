export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">📖</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Community Stories
          </h1>
          <p className="text-xl text-orange-100">
            Celebrating the people and moments that make Loughrea special
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Every Story Matters
            </h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Stories are how we share our experiences, celebrate our successes, and learn from 
                each other. They help us see the humanity in our neighbors and understand the 
                richness of our community.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Types of Stories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🌟 Success Stories</h4>
                  <p className="text-sm">How community projects made a difference or individuals achieved their goals</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🏛️ Local History</h4>
                  <p className="text-sm">Stories about Loughrea's past and the people who shaped our town</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">💡 Lessons Learned</h4>
                  <p className="text-sm">What we discovered through challenges and how we grew from them</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">🤝 Acts of Kindness</h4>
                  <p className="text-sm">Small and large ways neighbors have helped each other</p>
                </div>
              </div>

              <blockquote className="border-l-4 border-orange-500 bg-orange-50 p-6 my-8 italic">
                "When we share our stories, we discover we have more in common than we thought. 
                Stories build empathy, understanding, and connection."
              </blockquote>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon!</h3>
                <p className="text-gray-700">
                  We're creating a space where community members can share their stories through 
                  text, photos, and videos. Whether it's a childhood memory, a recent accomplishment, 
                  or just a slice of daily life in Loughrea, your story matters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
