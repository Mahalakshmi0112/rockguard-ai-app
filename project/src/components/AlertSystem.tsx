import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Bell, Send, AlertTriangle, CheckCircle } from 'lucide-react';

// Define the shape of an Alert object from your API
export interface Alert {
  id: string;
  title: string;
  description: string;
  location: string;
  timestamp: string;
  status: 'active' | 'acknowledged' | 'resolved';
}

// ✅ Centralized style configuration based on status
const statusStyles = {
  active: {
    cardClasses: 'border-red-500 bg-red-50',
    icon: <AlertTriangle className="h-6 w-6 text-red-500" />,
    badge: <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">ACTIVE</span>
  },
  acknowledged: {
    cardClasses: 'border-yellow-500 bg-yellow-50',
    icon: <AlertTriangle className="h-6 w-6 text-yellow-500" />,
    badge: <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">ACKNOWLEDGED</span>
  },
  resolved: {
    cardClasses: 'border-green-500 bg-green-50',
    icon: <CheckCircle className="h-6 w-6 text-green-500" />,
    badge: <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">RESOLVED</span>
  },
  // ✅ FIX #2: Added a default style to prevent crashes from unknown statuses
  default: {
    cardClasses: 'border-gray-500 bg-gray-50',
    icon: <Bell className="h-6 w-6 text-gray-500" />,
    badge: <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">UNKNOWN</span>
  }
};

const AlertSystem: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeAlertId, setActiveAlertId] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch('http://127.0.0.1:5000/api/predict');
        if (!response.ok) {
          throw new Error('Failed to fetch data from the server.');
        }
        const data: Alert[] = await response.json();
        setAlerts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        toast.error('Could not load alert data.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const handleMarkComplete = (alertId: string) => {
    setAlerts(currentAlerts =>
      currentAlerts.map(alert =>
        alert.id === alertId ? { ...alert, status: 'resolved' } : alert
      )
    );
    setActiveAlertId(currentId => currentId === alertId ? null : currentId);
    toast.success('Alert marked as resolved!');
  };

  if (isLoading) {
    return <div className="p-8">Loading alerts...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error}</div>;
  }

  const activeCount = alerts.filter(a => a.status === 'active').length;
  const warningCount = alerts.filter(a => a.status === 'acknowledged').length;
  const resolvedCount = alerts.filter(a => a.status === 'resolved').length;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Alert Management System</h1>
        <p className="text-gray-600">Real-time alert monitoring with automated action plans and emergency protocols</p>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Statistics Cards */}
        <div className="bg-white rounded-lg p-6 shadow">
            <p className="text-red-600 text-sm font-medium uppercase">Active Alerts</p>
            <p className="text-3xl font-bold text-red-600">{activeCount}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow">
            <p className="text-yellow-600 text-sm font-medium uppercase">Warnings</p>
            <p className="text-3xl font-bold text-yellow-600">{warningCount}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow">
            <p className="text-green-600 text-sm font-medium uppercase">Resolved</p>
            <p className="text-3xl font-bold text-green-600">{resolvedCount}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow">
            <p className="text-blue-600 text-sm font-medium uppercase">Total Today</p>
            <p className="text-3xl font-bold text-blue-600">{alerts.length}</p>
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-6">
        {alerts.map((alert) => {
          // ✅ FIX #2: Safely get styles, falling back to 'default' if status is unknown
          const styles = statusStyles[alert.status] || statusStyles.default;
          const isDetailsVisible = activeAlertId === alert.id;

          return (
            // ✅ FIX #1: The className is now wrapped in a template literal (backticks ``)
            <div key={alert.id} className={`bg-white rounded-lg shadow-lg border-l-4 transition-all duration-300 ${styles.cardClasses} ${alert.status === 'resolved' ? 'opacity-70' : ''}`}>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    {styles.icon}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                      <p className="text-sm text-gray-600">{alert.location} • {alert.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {styles.badge}
                    <button
                      onClick={() => setActiveAlertId(isDetailsVisible ? null : alert.id)}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                    >
                      {isDetailsVisible ? 'Hide Details' : 'View Details'}
                    </button>
                  </div>
                </div>
                
                <p className="text-gray-700 mt-4">{alert.description}</p>

                {isDetailsVisible && (
                  <div className="border-t mt-4 pt-4">
                    <div className="flex space-x-2 mt-4">
                      <button
                        onClick={() => handleMarkComplete(alert.id)}
                        disabled={alert.status === 'resolved'}
                        className="flex items-center px-3 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Mark as Complete
                      </button>
                      <button
                        disabled={alert.status === 'resolved'}
                        className="flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <Send className="h-4 w-4 mr-1" />
                        Send Update
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlertSystem;