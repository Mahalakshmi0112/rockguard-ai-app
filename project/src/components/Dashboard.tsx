import React from 'react';
import { AlertTriangle, Shield, TrendingUp, Users } from 'lucide-react';
import RiskIndicator from './RiskIndicator';
import QuickStats from './QuickStats';
import RecentAlerts from './RecentAlerts';

const Dashboard: React.FC = () => {
  const overallRisk = 'warning'; // This would come from your ML model

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Rockfall Prediction Dashboard
        </h1>
        <p className="text-gray-600">
          Real-time AI-powered monitoring and risk assessment for open pit mine operations
        </p>
      </div>

      {/* Overall Risk Status */}
      <div className="mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Overall Mine Risk Status</h2>
          <div className="flex items-center justify-center">
            <RiskIndicator 
              level={overallRisk} 
              size="large"
              showLabel={true}
              description="Current risk assessment based on multiple geological and environmental factors"
            />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <QuickStats 
          title="Active Zones"
          value="12"
          icon={<Shield className="h-6 w-6" />}
          color="blue"
        />
        <QuickStats 
          title="High Risk Areas"
          value="3"
          icon={<AlertTriangle className="h-6 w-6" />}
          color="red"
        />
        <QuickStats 
          title="Prediction Accuracy"
          value="94.2%"
          icon={<TrendingUp className="h-6 w-6" />}
          color="green"
        />
        <QuickStats 
          title="On-Duty Personnel"
          value="28"
          icon={<Users className="h-6 w-6" />}
          color="purple"
        />
      </div>

      {/* Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentAlerts />
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">System Health</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>ML Model Status</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Active
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Sensor Network</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                98% Online
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Data Processing</span>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                Processing
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Alert System</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;