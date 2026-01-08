import React from 'react';
import Icon from 'components/AppIcon';

const CapacityGauge = ({ percentage, unit }) => {
  const getStatusColor = () => {
    if (percentage >= 95) return 'text-error';
    if (percentage >= 90) return 'text-warning';
    if (percentage >= 80) return 'text-primary';
    return 'text-success';
  };

  const getStatusBg = () => {
    if (percentage >= 95) return 'bg-error';
    if (percentage >= 90) return 'bg-warning';
    if (percentage >= 80) return 'bg-primary';
    return 'bg-success';
  };

  const getStatusText = () => {
    if (percentage >= 95) return 'Critical Capacity';
    if (percentage >= 90) return 'High Capacity';
    if (percentage >= 80) return 'Moderate Capacity';
    return 'Normal Capacity';
  };

  // Generate mock trend data for sparkline
  const trendData = Array.from({ length: 24 }, (_, i) => {
    const baseValue = percentage - 10 + Math.random() * 20;
    return Math.max(0, Math.min(100, baseValue));
  });

  const maxTrend = Math.max(...trendData);
  const minTrend = Math.min(...trendData);

  // Calculate circumference for the circular progress
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-surface rounded-clinical shadow-clinical p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-text-primary">
          Capacity Overview - {unit}
        </h2>
        <div className={`
          flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium
          ${percentage >= 95 ? 'bg-error-100 text-error' :
            percentage >= 90 ? 'bg-warning-100 text-warning' :
            percentage >= 80 ? 'bg-primary-100 text-primary': 'bg-success-100 text-success'}
        `}>
          <Icon 
            name={percentage >= 90 ? 'AlertTriangle' : 'CheckCircle'} 
            size={16} 
          />
          <span>{getStatusText()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Circular Gauge */}
        <div className="flex flex-col items-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-border"
              />
              {/* Progress circle */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className={`transition-all duration-1000 ease-out ${getStatusColor()}`}
                strokeLinecap="round"
              />
            </svg>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className={`text-4xl font-bold ${getStatusColor()}`}>
                {Math.round(percentage)}%
              </div>
              <div className="text-sm text-text-secondary mt-1">
                Capacity
              </div>
            </div>
          </div>

          {/* Capacity Thresholds */}
          <div className="mt-6 space-y-2 w-full">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Optimal (0-80%)</span>
              <div className="w-4 h-4 bg-success rounded"></div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Moderate (80-90%)</span>
              <div className="w-4 h-4 bg-primary rounded"></div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">High (90-95%)</span>
              <div className="w-4 h-4 bg-warning rounded"></div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Critical (95%+)</span>
              <div className="w-4 h-4 bg-error rounded"></div>
            </div>
          </div>
        </div>

        {/* Trend Analysis */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              24-Hour Trend
            </h3>
            
            {/* Sparkline */}
            <div className="relative h-24 bg-primary-50 rounded-clinical p-4">
              <svg className="w-full h-full" viewBox="0 0 240 60">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                  points={trendData.map((value, index) => 
                    `${index * 10},${60 - (value / 100) * 60}`
                  ).join(' ')}
                />
                {/* Current point */}
                <circle
                  cx={230}
                  cy={60 - (percentage / 100) * 60}
                  r="3"
                  className={`${getStatusColor()}`}
                  fill="currentColor"
                />
              </svg>
              
              {/* Trend labels */}
              <div className="absolute bottom-1 left-2 text-xs text-text-secondary">
                24h ago
              </div>
              <div className="absolute bottom-1 right-2 text-xs text-text-secondary">
                Now
              </div>
            </div>
          </div>

          {/* Trend Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary-50 rounded-clinical p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="TrendingUp" size={20} className="text-success" />
                <span className="text-sm font-medium text-text-secondary">Peak (24h)</span>
              </div>
              <div className="text-xl font-bold text-text-primary">
                {Math.round(maxTrend)}%
              </div>
            </div>

            <div className="bg-primary-50 rounded-clinical p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="TrendingDown" size={20} className="text-primary" />
                <span className="text-sm font-medium text-text-secondary">Low (24h)</span>
              </div>
              <div className="text-xl font-bold text-text-primary">
                {Math.round(minTrend)}%
              </div>
            </div>
          </div>

          {/* Forecast */}
          <div className="bg-warning-50 rounded-clinical p-4 border border-warning">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={20} className="text-warning" />
              <span className="text-sm font-medium text-warning">Capacity Forecast</span>
            </div>
            <p className="text-sm text-text-primary">
              Based on current trends, capacity may reach{' '}
              <span className="font-semibold">
                {Math.round(percentage + (Math.random() * 10 - 5))}%
              </span>{' '}
              within the next 4 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CapacityGauge;