import React from 'react';
import Icon from 'components/AppIcon';

const MetricCard = ({ title, value, subValue, trend, icon, color = 'primary' }) => {
  const getColorClasses = (color) => {
    const colorMap = {
      primary: 'bg-primary-50 text-primary border-primary-100',
      success: 'bg-success-50 text-success border-success-100',
      warning: 'bg-warning-50 text-warning border-warning-100',
      error: 'bg-error-50 text-error border-error-100',
      secondary: 'bg-secondary-50 text-secondary border-secondary-100'
    };
    return colorMap[color] || colorMap.primary;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing':
        return { icon: 'TrendingUp', color: 'text-error' };
      case 'decreasing':
        return { icon: 'TrendingDown', color: 'text-success' };
      case 'improving':
        return { icon: 'TrendingUp', color: 'text-success' };
      case 'stable':
        return { icon: 'Minus', color: 'text-text-secondary' };
      default:
        return null;
    }
  };

  const trendInfo = getTrendIcon(trend);

  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-4 hover:shadow-clinical-lg transition-shadow duration-150">
      <div className="flex items-start justify-between mb-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-clinical ${getColorClasses(color)}`}>
          <Icon name={icon} size={20} />
        </div>
        {trendInfo && (
          <Icon name={trendInfo.icon} size={16} className={trendInfo.color} />
        )}
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        <div className="text-2xl font-bold text-text-primary">{value}</div>
        {subValue && (
          <div className="text-xs text-text-secondary">{subValue}</div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;