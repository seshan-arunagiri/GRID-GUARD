
import React from 'react';
import { Location } from '../types';

interface MapViewProps {
  location: Location;
}

const MapView: React.FC<MapViewProps> = ({ location }) => {
  const { lat, lon } = location;
  const bbox = `${lon - 0.01},${lat - 0.01},${lon + 0.01},${lat + 0.01}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;

  return (
    <div className="bg-gray-800 p-4 rounded-lg h-64 md:h-full w-full">
      <h3 className="text-lg font-semibold mb-2 text-white">Device Location</h3>
      <p className="text-sm text-gray-400 mb-4">{location.name}</p>
      <iframe
        width="100%"
        height="80%"
        className="rounded-md border-2 border-gray-700"
        src={mapUrl}
        title={`Map of ${location.name}`}
      ></iframe>
    </div>
  );
};

export default MapView;
