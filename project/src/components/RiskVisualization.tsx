import React, { useState } from 'react';
import { MapPin, Layers, Filter } from 'lucide-react';

const RiskVisualization: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [filterLevel, setFilterLevel] = useState<string>('all');

  const zones = [
    { id: 'A-1', name: 'North Sector A-1', risk: 'safe', x: 20, y: 15, details: 'Stable rock formation, low seismic activity' },
    { id: 'A-2', name: 'North Sector A-2', risk: 'safe', x: 40, y: 20, details: 'Recently reinforced, good drainage' },
    { id: 'A-3', name: 'North Sector A-3', risk: 'warning', x: 60, y: 25, details: 'Increased moisture detected, monitoring required' },
    { id: 'B-1', name: 'East Sector B-1', risk: 'safe', x: 75, y: 40, details: 'Optimal conditions, regular maintenance' },
    { id: 'B-2', name: 'East Sector B-2', risk: 'danger', x: 80, y: 60, details: 'Critical fracture patterns, evacuation zone' },
    { id: 'C-1', name: 'South Sector C-1', risk: 'warning', x: 50, y: 80, details: 'Weather-related erosion, preventive measures active' },
    { id: 'C-2', name: 'South Sector C-2', risk: 'safe', x: 30, y: 75, details: 'New safety barriers installed' },
    { id: 'D-1', name: 'West Sector D-1', risk: 'warning', x: 15, y: 50, details: 'Geological survey recommended' }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'safe': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'danger': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredZones = filterLevel === 'all' 
    ? zones 
    : zones.filter(zone => zone.risk === filterLevel);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Risk Zone Visualization</h1>
        <p className="text-gray-600">Interactive map showing real-time risk assessment across mine sectors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filters & Controls
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Level Filter
              </label>
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Levels</option>
                <option value="safe">Safe Only</option>
                <option value="warning">Warning Only</option>
                <option value="danger">Danger Only</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Legend
              </label>
              <div className="space-y-2">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm">Safe Zone</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-sm">Warning Zone</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                  <span className="text-sm">Danger Zone</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Visualization */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Layers className="h-5 w-5 mr-2" />
            Mine Site Map
          </h3>
          
          <div className="relative bg-gray-100 rounded-lg h-96 overflow-hidden">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-10 grid-rows-10 h-full">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="border border-gray-300"></div>
                ))}
              </div>
            </div>
            
            {/* Zone markers */}
            {filteredZones.map((zone) => (
              <div
                key={zone.id}
                className={`absolute w-6 h-6 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 hover:scale-110 ${getRiskColor(zone.risk)} ${selectedZone === zone.id ? 'ring-4 ring-blue-300 scale-125' : ''}`}
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
              >
                <MapPin className="h-4 w-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
            ))}

            {/* Compass */}
            <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-lg p-2 text-xs">
              <div className="text-center font-semibold">N</div>
              <div className="flex justify-between mt-1">
                <span>W</span>
                <span>E</span>
              </div>
              <div className="text-center">S</div>
            </div>
          </div>
        </div>

        {/* Zone Details */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Zone Details</h3>
          
          {selectedZone ? (
            <div className="space-y-4">
              {zones
                .filter(zone => zone.id === selectedZone)
                .map(zone => (
                  <div key={zone.id}>
                    <div className="flex items-center mb-2">
                      <div className={`w-3 h-3 rounded-full mr-2 ${getRiskColor(zone.risk)}`}></div>
                      <h4 className="font-semibold">{zone.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Zone ID: {zone.id}</p>
                    <p className="text-sm text-gray-700">{zone.details}</p>
                    <div className="mt-3 p-3 bg-gray-50 rounded">
                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span>Risk Level:</span>
                          <span className="capitalize font-medium">{zone.risk}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span>Last Updated:</span>
                          <span>5 min ago</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Next Inspection:</span>
                          <span>Tomorrow</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              Click on a zone marker to view details
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiskVisualization;