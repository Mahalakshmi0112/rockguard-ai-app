import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  Map, 
  Users, 
  Activity 
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Activity },
    { path: '/risk-visualization', label: 'Risk Zones', icon: Map },
    { path: '/predictions', label: 'Predictions', icon: TrendingUp },
    { path: '/alerts', label: 'Alert System', icon: AlertTriangle },
    { path: '/contacts', label: 'Emergency Contacts', icon: Users },
  ];

  return (
    <div className="bg-gray-900 text-white w-64 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">RockGuard AI</h1>
            <p className="text-sm text-gray-400">Mine Safety System</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  // After (Correct) ✅
                  className={({ isActive }: { isActive: boolean }) =>
                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <div className="text-sm text-gray-400">
          <p>System Status: Online</p>
          <p>Last Update: 2 min ago</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;