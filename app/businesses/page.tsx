'use client';

import { useState } from 'react';
import { BusinessMap } from '@/components/BusinessMap';
import { BusinessList } from '@/components/BusinessList';
import { businesses } from '@/data/businesses';

export default function BusinessesPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              Loughrea Business Directory
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Discover 340+ local businesses, services, and attractions
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-3xl font-bold">{businesses.length}</div>
              <div className="text-sm text-blue-100">Total Listings</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-3xl font-bold">8</div>
              <div className="text-sm text-blue-100">Categories</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-3xl font-bold">107</div>
              <div className="text-sm text-blue-100">Schools</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-3xl font-bold">77</div>
              <div className="text-sm text-blue-100">Churches</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* View Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg border border-gray-300 bg-white p-1">
              <button
                onClick={() => setViewMode('map')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  viewMode === 'map'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                🗺️ Map View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                📋 List View
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar - Filters and List */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <BusinessList
                  businesses={businesses}
                  selectedCategories={selectedCategories}
                  onCategoryToggle={handleCategoryToggle}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </div>
            </div>

            {/* Main Content - Map or Detailed List */}
            <div className="lg:col-span-2">
              {viewMode === 'map' ? (
                <div className="bg-white rounded-lg shadow-md p-4">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900">
                    Interactive Map
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Click on the markers to view business details. Use the filters on the left to narrow down your search.
                  </p>
                  <BusinessMap
                    businesses={businesses}
                    selectedCategories={selectedCategories}
                  />
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900">
                    All Businesses
                  </h2>
                  <BusinessList
                    businesses={businesses}
                    selectedCategories={selectedCategories}
                    onCategoryToggle={handleCategoryToggle}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


