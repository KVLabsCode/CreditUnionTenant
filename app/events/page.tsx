export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-600 to-pink-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">📅</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Community Events
          </h1>
          <p className="text-xl text-pink-100">
            Connect with neighbors through local gatherings and activities
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Building Connections Through Events
            </h2>
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Community events are where relationships are formed, skills are shared, and our 
                sense of belonging grows. From casual meet-ups to organized workshops, these 
                gatherings strengthen the fabric of our community.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Types of Community Events</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl">☕</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Social Gatherings</h4>
                    <p className="text-sm">Casual meet-ups, coffee mornings, and community dinners where neighbors can connect</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl">🎓</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Workshops & Classes</h4>
                    <p className="text-sm">Learn new skills from community members who are willing to share their expertise</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl">🎉</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Celebrations</h4>
                    <p className="text-sm">Seasonal festivals, milestone celebrations, and cultural events that bring joy to our community</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl">🤝</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Volunteer Opportunities</h4>
                    <p className="text-sm">Group activities to improve our community spaces or help those in need</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-3xl">💬</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Community Meetings</h4>
                    <p className="text-sm">Discussions about local issues, planning sessions for projects, and decision-making gatherings</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon!</h3>
                <p className="text-gray-700">
                  We're building an events calendar where you can discover upcoming activities, 
                  RSVP to gatherings, and create your own events. Stay tuned for ways to connect 
                  with your neighbors face-to-face!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
