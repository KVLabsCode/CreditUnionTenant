'use client';

import { Business, CATEGORY_CONFIG, CATEGORIES } from '@/data/businesses';

interface CategoryStatsProps {
  businesses: Business[];
}

export function CategoryStats({ businesses }: CategoryStatsProps) {
  const stats = CATEGORIES.map(category => {
    const count = businesses.filter(b => b.category === category).length;
    const config = CATEGORY_CONFIG[category];
    return {
      category,
      count,
      icon: config.icon,
      color: config.color
    };
  }).filter(stat => stat.count > 0);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(stat => (
        <div
          key={stat.category}
          className="bg-white rounded-lg p-4 shadow-sm border-l-4 hover:shadow-md transition-shadow"
          style={{ borderLeftColor: stat.color }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{stat.icon}</span>
            <span className="text-2xl font-bold text-gray-900">{stat.count}</span>
          </div>
          <div className="text-sm text-gray-600">{stat.category}</div>
        </div>
      ))}
    </div>
  );
}


