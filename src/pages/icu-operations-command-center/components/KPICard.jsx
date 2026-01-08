import React from 'react';
import Icon from 'components/AppIcon';

const KPICard = ({ 
  title, 
  value, 
  total, 
  percentage, 
  trend, 
  status, 
  icon 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      case 'normal':
      default:
        return 'text-success';
    }
  };

  const getStatusBg = () => {
    switch (status) {
      case 'critical':
        return 'bg-error-50 border-error';
      case 'warning':
        return 'bg-warning-50 border-warning';
      case 'normal':
      default:
        return 'bg-success-50 border-success';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return 'TrendingUp';
      case 'down':
        return 'TrendingDown';
      case 'stable':
      default:
        return 'Minus';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return status === 'critical' ? 'text-error' : 'text-success';
      case 'down':
        return status === 'critical' ? 'text-error' : 'text-warning';
      case 'stable':
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className={`
      bg-surface rounded-clinical shadow-clinical p-6 border-l-4 transition-all duration-150
      ${getStatusBg()}
    `}>
      <div className="flex items-center justify-between mb-4">
        <div className={`
          w-12 h-12 rounded-clinical flex items-center justify-center
          ${status === 'critical' ? 'bg-error-100' : 
            status === 'warning' ? 'bg-warning-100' : 'bg-success-100'}
        `}>
          <Icon 
            name={icon} 
            size={24} 
            className={getStatusColor()}
          />
        </div>
        <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
          <Icon name={getTrendIcon()} size={16} />
          <span className="text-xs font-medium">
            {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-text-secondary">
          {title}
        </h3>
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-heading font-bold text-text-primary">
            {value}
          </span>
          {total && (
            <span className="text-sm text-text-secondary">
              of {total}
            </span>
          )}
        </div>
        
        {percentage !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-text-secondary">Utilization</span>
              <span className={`font-medium ${getStatusColor()}`}>
                {Math.round(percentage)}%
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className={`
                  h-2 rounded-full transition-all duration-300
                  ${status === 'critical' ? 'bg-error' : 
                    status === 'warning' ? 'bg-warning' : 'bg-success'}
                `}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;