'use client';

import { useEffect, useState, useMemo } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { Business } from '@/data/businesses';

const containerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '12px',
};

const center = {
  lat: 53.1973,
  lng: -8.5660
};

interface BusinessMapProps {
  businesses: Business[];
  selectedCategories: string[];
}

export function BusinessMap({ businesses, selectedCategories }: BusinessMapProps) {
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Filter businesses based on selected categories
  const filteredBusinesses = useMemo(() => {
    if (selectedCategories.length === 0) {
      return businesses;
    }
    return businesses.filter(b => selectedCategories.includes(b.category));
  }, [businesses, selectedCategories]);

  // Get Google Maps API key from environment variable
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center p-8">
          <p className="text-gray-600 mb-4">
            Google Maps API key not configured.
          </p>
          <p className="text-sm text-gray-500">
            Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file
          </p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript 
      googleMapsApiKey={apiKey}
      onLoad={() => setMapLoaded(true)}
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={14}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        }}
      >
        {mapLoaded && filteredBusinesses.map((business) => (
          <Marker
            key={business.id}
            position={business.location}
            onClick={() => setSelectedBusiness(business)}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              fillColor: business.color,
              fillOpacity: 0.9,
              strokeColor: '#ffffff',
              strokeWeight: 2,
              scale: 8,
            }}
          />
        ))}

        {selectedBusiness && (
          <InfoWindow
            position={selectedBusiness.location}
            onCloseClick={() => setSelectedBusiness(null)}
          >
            <div className="p-2 max-w-xs">
              <h3 className="font-semibold text-lg mb-1">
                {selectedBusiness.icon} {selectedBusiness.name}
              </h3>
              <p className="text-sm text-gray-600 mb-1">
                {selectedBusiness.category}
              </p>
              <p className="text-sm text-gray-500">
                {selectedBusiness.address}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
}


