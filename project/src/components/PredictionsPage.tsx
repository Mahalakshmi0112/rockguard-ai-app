import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { TrendingUp, Calendar, BarChart3 } from 'lucide-react';

const PredictionsPage: React.FC = () => {
  const reportTemplateRef = useRef<HTMLDivElement>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24');
  const [selectedZone, setSelectedZone] = useState('A-3');

  const handleGeneratePdf = () => {
    const input = reportTemplateRef.current;
    if (!input) {
      console.error("The report template element was not found.");
      return;
    }
    html2canvas(input, { 
      scale: 2, // Higher scale for better quality
      backgroundColor: '#f9fafb' // Match your bg-gray-50 color
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4', true); // `true` for compression
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('rockguard_prediction_report.pdf');
    });
  };

  // Mock data for demonstration
  const generateMockData = (hours: number) => {
    const data = [];
    const now = new Date();
    for (let i = hours; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      const baseRisk = Math.sin(i / 4) * 30 + 50;
      const noise = (Math.random() - 0.5) * 20;
      const risk = Math.max(0, Math.min(100, baseRisk + noise));
      data.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        risk: risk,
        level: risk < 30 ? 'safe' : risk < 70 ? 'warning' : 'danger'
      });
    }
    return data;
  };

  const data = generateMockData(parseInt(selectedTimeframe));

  const zones = [
    { id: 'A-3', name: 'North Sector A-3', currentRisk: 'warning' },
    { id: 'B-2', name: 'East Sector B-2', currentRisk: 'danger' },
    { id: 'C-1', name: 'South Sector C-1', currentRisk: 'warning' },
    { id: 'D-1', name: 'West Sector D-1', currentRisk: 'safe' }
  ];

  return (
    <div className="p-6 bg-gray-50" ref={reportTemplateRef}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Prediction Graphs & Analytics</h1>
        <p className="text-gray-600">AI-powered predictive analysis and historical trend visualization</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="h-4 w-4 inline mr-2" />
              Time Range
            </label>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="24">Last 24 Hours</option>
              <option value="72">Last 3 Days</option>
              <option value="168">Last Week</option>
              <option value="720">Last Month</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <BarChart3 className="h-4 w-4 inline mr-2" />
              Zone Selection
            </label>
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {zones.map((zone) => (
                <option key={zone.id} value={zone.id}>{zone.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGeneratePdf}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* ... (The rest of your beautiful graph and analytics JSX goes here) ... */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Graph */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Risk Prediction Timeline
            </h3>
            <div className="text-sm text-gray-500">
              Zone: {zones.find(z => z.id === selectedZone)?.name}
            </div>
          </div>

          <div className="relative h-80">
            {/* Graph background */}
            <div className="absolute inset-0 bg-gray-50 rounded">
              <svg className="w-full h-full" viewBox="0 0 800 320">
                {/* Grid lines */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={i * 64}
                    x2="800"
                    y2={i * 64}
                    stroke="#e5e7eb"
                    strokeWidth="1"
                  />
                ))}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line
                    key={i}
                    x1={i * 100}
                    y1="0"
                    x2={i * 100}
                    y2="320"
                    stroke="#e5e7eb"
                    strokeWidth="1"
                  />
                ))}

                {/* Risk zones */}
                <rect x="0" y="0" width="800" height="96" fill="rgba(239, 68, 68, 0.1)" />
                <rect x="0" y="96" width="800" height="128" fill="rgba(245, 158, 11, 0.1)" />
                <rect x="0" y="224" width="800" height="96" fill="rgba(34, 197, 94, 0.1)" />

                {/* Data line */}
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  points={data.map((point, index) => 
                    `${(index / (data.length - 1)) * 800},${320 - (point.risk / 100) * 320}`
                  ).join(' ')}
                />

                {/* Data points */}
                {data.map((point, index) => (
                  <circle
                    key={index}
                    cx={(index / (data.length - 1)) * 800}
                    cy={320 - (point.risk / 100) * 320}
                    r="4"
                    fill={
                      point.level === 'danger' ? '#ef4444' :
                      point.level === 'warning' ? '#f59e0b' : '#22c55e'
                    }
                  />
                ))}
              </svg>
            </div>

            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 -ml-8">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            {/* X-axis labels */}
            <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-gray-500 -mb-6">
              {data.filter((_, i) => i % Math.ceil(data.length / 8) === 0).map((point, index) => (
                <span key={index}>{point.time}</span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
              <span>Danger Zone (70-100%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
              <span>Warning Zone (30-70%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
              <span>Safe Zone (0-30%)</span>
            </div>
          </div>
        </div>

        {/* Analytics Panel */}
        <div className="space-y-6">
          {/* Current Status */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Current Analysis</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Current Risk Level</span>
                  <span className="font-semibold">65%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Prediction Confidence</span>
                  <span className="font-semibold">94%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Stability Index</span>
                  <span className="font-semibold">72%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Predictions */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">24-Hour Forecast</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                <span className="text-sm">Next 6 hours</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                  WARNING
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-red-50 rounded">
                <span className="text-sm">6-12 hours</span>
                <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                  DANGER
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                <span className="text-sm">12-24 hours</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                  WARNING
                </span>
              </div>
            </div>
          </div>

          {/* Key Factors */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Contributing Factors</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Weather Impact</span>
                <span className="text-red-600 font-semibold">High</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Geological Stress</span>
                <span className="text-yellow-600 font-semibold">Medium</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Seismic Activity</span>
                <span className="text-green-600 font-semibold">Low</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Ground Water</span>
                <span className="text-yellow-600 font-semibold">Medium</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Material Fatigue</span>
                <span className="text-red-600 font-semibold">High</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default PredictionsPage;