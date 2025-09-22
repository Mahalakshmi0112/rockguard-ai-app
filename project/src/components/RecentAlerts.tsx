import React from 'react';
import { Clock, MapPin } from 'lucide-react';

const RecentAlerts: React.FC = () => {
  const alerts = [
    {
      id: 1,
      level: 'warning',
      message: 'Increased seismic activity detected in Zone A-3',
      location: 'North Sector, Level 2',
      timestamp: '2 minutes ago',
      action: 'Monitoring enhanced sensors'
    },
    {
      id: 2,
      level: 'safe',
      message: 'Risk level normalized in Zone B-1',
      location: 'East Sector, Level 1',
      timestamp: '15 minutes ago',
      action: 'Operations resumed'
    },
    {
      id: 3,
      level: 'danger',
      message: 'Critical stability threshold reached',
      location: 'West Sector, Level 3',
      timestamp: '1 hour ago',
      action: 'Emergency evacuation completed'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'safe':
        return 'border-l-green-500 bg-green-50';
      case 'warning':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'danger':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Alerts</h3>
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border-l-4 p-4 rounded-r-lg ${getLevelColor(alert.level)}`}
          >
            <div className="flex justify-between items-start mb-2">
              <p className="font-medium text-gray-900">{alert.message}</p>
              <span className="text-xs text-gray-500 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {alert.timestamp}
              </span>
            </div>
            <div className="flex items-center text-sm text-gray-600 mb-1">
              <MapPin className="h-3 w-3 mr-1" />
              {alert.location}
            </div>
            <p className="text-sm text-gray-700">Action: {alert.action}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentAlerts;