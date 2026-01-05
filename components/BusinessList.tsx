'use client';

import { useState, useMemo } from 'react';
import { Business, CATEGORIES, CATEGORY_CONFIG } from '@/data/businesses';

interface BusinessListProps {
  businesses: Business[];
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function BusinessList({ 
  businesses, 
  selectedCategories, 
  onCategoryToggle,
  searchQuery,
  onSearchChange 
}: BusinessListProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Filter and search businesses
  const filteredBusinesses = useMemo(() => {
    let filtered = businesses;

    // Filter by category
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(b => selectedCategories.includes(b.category));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b => 
        b.name.toLowerCase().includes(query) ||
        b.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [businesses, selectedCategories, searchQuery]);

  // Group businesses by category
  const businessesByCategory = useMemo(() => {
    const grouped: Record<string, Business[]> = {};
    filteredBusinesses.forEach(business => {
      if (!grouped[business.category]) {
        grouped[business.category] = [];
      }
      grouped[business.category].push(business);
    });
    return grouped;
  }, [filteredBusinesses]);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search businesses..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <svg
          className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Category Filters */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter by Category</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(category => {
            const config = CATEGORY_CONFIG[category];
            const isSelected = selectedCategories.includes(category);
            const count = businesses.filter(b => b.category === category).length;
            
            return (
              <button
                key={category}
                onClick={() => onCategoryToggle(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                }`}
                style={isSelected ? { backgroundColor: config.color } : {}}
              >
                {config.icon} {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredBusinesses.length} of {businesses.length} businesses
      </div>

      {/* Business List */}
      <div className="space-y-4">
        {Object.entries(businessesByCategory).sort(([a], [b]) => a.localeCompare(b)).map(([category, categoryBusinesses]) => {
          const config = CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG];
          const isExpanded = expandedCategory === category;
          
          return (
            <div key={category} className="bg-white rounded-lg shadow-sm border border-gray-200">
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{config.icon}</span>
                  <span className="font-semibold text-gray-900">{category}</span>
                  <span className="text-sm text-gray-500">({categoryBusinesses.length})</span>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isExpanded && (
                <div className="px-4 pb-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {categoryBusinesses.sort((a, b) => a.name.localeCompare(b.name)).map(business => (
                      <div
                        key={business.id}
                        className="p-3 rounded-md hover:bg-gray-50 border border-gray-100"
                      >
                        <div className="font-medium text-gray-900">{business.name}</div>
                        <div className="text-sm text-gray-500">{business.address}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredBusinesses.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg mb-2">No businesses found</p>
            <p className="text-sm">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}


