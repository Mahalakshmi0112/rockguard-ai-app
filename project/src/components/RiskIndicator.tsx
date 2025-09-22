import React from 'react';
import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

interface RiskIndicatorProps {
  level: 'safe' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
  description?: string;
}

const RiskIndicator: React.FC<RiskIndicatorProps> = ({ 
  level, 
  size = 'medium', 
  showLabel = false,
  description 
}) => {
  const getRiskConfig = () => {
    switch (level) {
      case 'safe':
        return {
          color: 'text-green-500',
          bgColor: 'bg-green-100',
          borderColor: 'border-green-300',
          icon: CheckCircle,
          label: '🟢 SAFE',
          message: 'Normal condition - Continue operations, routine monitoring',
          textColor: 'text-green-700'
        };
      case 'warning':
        return {
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-100',
          borderColor: 'border-yellow-300',
          icon: AlertTriangle,
          label: '🟡 WARNING',
          message: 'Risk detected - Investigate issue, prepare corrective measures',
          textColor: 'text-yellow-700'
        };
      case 'danger':
        return {
          color: 'text-red-500',
          bgColor: 'bg-red-100',
          borderColor: 'border-red-300',
          icon: AlertCircle,
          label: '🔴 DANGER',
          message: 'Critical condition - Immediate intervention, emergency protocols',
          textColor: 'text-red-700'
        };
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return {
          container: 'p-4',
          icon: 'h-8 w-8',
          label: 'text-lg',
          description: 'text-sm'
        };
      case 'medium':
        return {
          container: 'p-6',
          icon: 'h-12 w-12',
          label: 'text-xl',
          description: 'text-base'
        };
      case 'large':
        return {
          container: 'p-8',
          icon: 'h-16 w-16',
          label: 'text-2xl',
          description: 'text-lg'
        };
    }
  };

  const config = getRiskConfig();
  const sizeClasses = getSizeClasses();
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} ${config.borderColor} border-2 rounded-lg ${sizeClasses.container} text-center`}>
      <div className="flex flex-col items-center space-y-3">
        <Icon className={`${config.color} ${sizeClasses.icon}`} />
        {showLabel && (
          <div className={`font-bold ${config.textColor} ${sizeClasses.label}`}>
            {config.label}
          </div>
        )}
        {description && (
          <p className={`${config.textColor} ${sizeClasses.description} max-w-md`}>
            {config.message}
          </p>
        )}
        {description && size === 'large' && (
          <p className={`text-gray-600 text-sm mt-2`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default RiskIndicator;