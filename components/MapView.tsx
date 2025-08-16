import React from 'react';
import { Activity } from '../types';
import { Card } from './ui/Card';

interface MapViewProps {
  activities: Activity[];
}

const MapView: React.FC<MapViewProps> = ({ activities }) => {
  if (activities.length === 0) {
    return (
      <Card className="aspect-square flex items-center justify-center bg-gray-200">
        <p className="text-gray-500">No activities to display on map.</p>
      </Card>
    );
  }

  // Find bounding box of all coordinates
  const latitudes = activities.map(a => a.coordinates.latitude);
  const longitudes = activities.map(a => a.coordinates.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);

  const latRange = maxLat - minLat;
  const lonRange = maxLon - minLon;

  const getPosition = (lat: number, lon: number) => {
    // Add small padding
    const padding = 0.1;
    const effectiveLatRange = latRange === 0 ? 1 : latRange * (1 + 2 * padding);
    const effectiveLonRange = lonRange === 0 ? 1 : lonRange * (1 + 2 * padding);

    const x = ((lon - minLon + latRange * padding) / effectiveLonRange) * 100;
    const y = ((maxLat - lat + lonRange * padding) / effectiveLatRange) * 100;

    return { x, y };
  };

  const points = activities.map(a => getPosition(a.coordinates.latitude, a.coordinates.longitude));

  return (
    <Card className="aspect-square w-full relative overflow-hidden rounded-xl shadow-lg">
      <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{backgroundImage: "url('https://i.imgur.com/5rM923p.png')"}}></div>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Draw lines between points */}
        {points.slice(1).map((point, index) => (
          <line
            key={`line-${index}`}
            x1={points[index].x}
            y1={points[index].y}
            x2={point.x}
            y2={point.y}
            stroke="#10B981"
            strokeWidth="1"
            strokeDasharray="2 1"
          />
        ))}
        {/* Draw points */}
        {points.map((point, index) => (
          <g key={`marker-${index}`} transform={`translate(${point.x}, ${point.y})`}>
            <circle cx="0" cy="0" r="2" fill="#10B981" stroke="white" strokeWidth="0.5" />
            <text
              x="0"
              y="-3"
              fontSize="3"
              textAnchor="middle"
              fill="white"
              stroke="#10B981"
              strokeWidth="0.1"
              className="font-bold"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
    </Card>
  );
};

export default MapView;
