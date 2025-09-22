import React from 'react';

interface QuickStatsProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'blue' | 'red' | 'green' | 'purple' | 'yellow';
}

const QuickStats: React.FC<QuickStatsProps> = ({ title, value, icon, color }) => {
  const getColorClasses = () => {
    switch (color) {
      case 'blue':
        return 'bg-blue-500 text-blue-100';
      case 'red':
        return 'bg-red-500 text-red-100';
      case 'green':
        return 'bg-green-500 text-green-100';
      case 'purple':
        return 'bg-purple-500 text-purple-100';
      case 'yellow':
        return 'bg-yellow-500 text-yellow-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            {title}
          </h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${getColorClasses()}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default QuickStats;