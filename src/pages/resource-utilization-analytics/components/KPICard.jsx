import React from 'react';
import Icon from 'components/AppIcon';

const KPICard = ({ data }) => {
  const { title, value, unit, trend, benchmark, status, icon, description } = data;

  const getStatusColor = () => {
    switch (status) {
      case 'above-target':
        return 'text-success';
      case 'below-target':
        return 'text-error';
      case 'at-target':
        return 'text-warning';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'above-target':
        return 'TrendingUp';
      case 'below-target':
        return 'TrendingDown';
      case 'at-target':
        return 'Minus';
      default:
        return 'Activity';
    }
  };

  const getStatusBgColor = () => {
    switch (status) {
      case 'above-target':
        return 'bg-success-50';
      case 'below-target':
        return 'bg-error-50';
      case 'at-target':
        return 'bg-warning-50';
      default:
        return 'bg-primary-50';
    }
  };

  const getTrendColor = () => {
    if (title.includes('Cost') && trend < 0) return 'text-success';
    if (title.includes('Cost') && trend > 0) return 'text-error';
    return trend >= 0 ? 'text-success' : 'text-error';
  };

  return (
    <div className="bg-surface rounded-clinical border border-border p-6 hover:shadow-clinical-lg hover:border-primary-200 transition-all duration-200 transform hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 ${getStatusBgColor()} rounded-clinical flex items-center justify-center shadow-sm`}>
            <Icon name={icon} size={24} className="text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-text-primary mb-1 leading-tight">{title}</h3>
            <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
          </div>
        </div>
        <div className={`w-8 h-8 ${getStatusBgColor()} rounded-full flex items-center justify-center`}>
          <Icon name={getStatusIcon()} size={16} className={getStatusColor()} />
        </div>
      </div>

      {/* Main Value */}
      <div className="mb-6">
        <div className="flex items-baseline space-x-1">
          <span className="text-4xl font-heading font-bold text-text-primary leading-none">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          <span className="text-xl font-bold text-text-primary leading-none">{unit}</span>
        </div>
      </div>

      {/* Trend and Benchmark */}
      <div className="space-y-3">
        {/* Trend */}
        <div className="flex items-center justify-between p-3 bg-background rounded-clinical">
          <span className="text-sm font-medium text-text-secondary">Trend</span>
          <div className={`flex items-center space-x-1 ${getTrendColor()}`}>
            <Icon 
              name={trend >= 0 ? 'ArrowUp' : 'ArrowDown'} 
              size={14} 
            />
            <span className="text-sm font-bold">
              {Math.abs(trend)}{unit === '$' ? '' : unit === '%' ? 'pp' : unit}
            </span>
          </div>
        </div>

        {/* Benchmark Comparison */}
        <div className="flex items-center justify-between p-3 bg-background rounded-clinical">
          <span className="text-sm font-medium text-text-secondary">Benchmark</span>
          <span className="text-sm font-bold text-text-primary">
            {benchmark.toLocaleString()}{unit}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary">Performance vs Target</span>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusBgColor()} ${getStatusColor()}`}>
              {status === 'above-target' ? 'Above' : status === 'below-target' ? 'Below' : 'At'} Target
            </span>
          </div>
          <div className="w-full bg-border rounded-full h-3 shadow-inner">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ease-out shadow-sm ${
                status === 'above-target' ? 'bg-gradient-to-r from-success to-success-600' : 
                status === 'below-target' ? 'bg-gradient-to-r from-error to-error-600' : 'bg-gradient-to-r from-warning to-warning-600'
              }`}
              style={{ 
                width: `${Math.min((value / benchmark) * 100, 100)}%` 
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-text-secondary">0</span>
            <span className="text-xs text-text-secondary">{benchmark.toLocaleString()}{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPICard;