import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function ProfilePage() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-5 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Your Profile</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage your community contributions
            </p>
          </div>

          <div className="px-6 py-5">
            <div className="mb-8">
              <h2 className="text-lg font-medium text-gray-900 mb-2">Account Information</h2>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-600">Email: <span className="font-medium text-gray-900">{user.email}</span></p>
                <p className="text-sm text-gray-600 mt-1">User ID: <span className="font-mono text-xs">{user.id}</span></p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Contribute to the Community</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/organisations/new"
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="text-3xl">🏢</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Create Organization</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Add a local organization or business to the community directory
                    </p>
                  </div>
                </Link>

                <Link
                  href="/assets/new"
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="text-3xl">🎁</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Share an Asset</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Share your skills, talents, or resources with the community
                    </p>
                  </div>
                </Link>

                <Link
                  href="/projects/new"
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="text-3xl">🚀</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Start a Project</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Propose a new community project or initiative
                    </p>
                  </div>
                </Link>

                <Link
                  href="/events/new"
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="text-3xl">📅</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Create Event</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Organize a community event or gathering
                    </p>
                  </div>
                </Link>

                <Link
                  href="/stories/new"
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <div className="text-3xl">📖</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Share a Story</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Tell your story and inspire others in the community
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
