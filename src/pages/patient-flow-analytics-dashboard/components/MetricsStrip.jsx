import React from 'react';
import Icon from 'components/AppIcon';

const MetricsStrip = ({ metrics, comparisonMode }) => {
  const metricCards = [
    {
      id: 'admissions',
      title: 'Daily Admissions',
      value: metrics.dailyAdmissions.current,
      previousValue: metrics.dailyAdmissions.previous,
      change: metrics.dailyAdmissions.change,
      icon: 'UserPlus',
      color: 'primary',
      unit: 'patients'
    },
    {
      id: 'discharges',
      title: 'Daily Discharges',
      value: metrics.dailyDischarges.current,
      previousValue: metrics.dailyDischarges.previous,
      change: metrics.dailyDischarges.change,
      icon: 'UserMinus',
      color: 'secondary',
      unit: 'patients'
    },
    {
      id: 'avgLOS',
      title: 'Avg Length of Stay',
      value: metrics.avgLengthOfStay.current,
      previousValue: metrics.avgLengthOfStay.previous,
      change: metrics.avgLengthOfStay.change,
      icon: 'Clock',
      color: 'warning',
      unit: 'days'
    },
    {
      id: 'turnover',
      title: 'Bed Turnover Rate',
      value: metrics.bedTurnoverRate.current,
      previousValue: metrics.bedTurnoverRate.previous,
      change: metrics.bedTurnoverRate.change,
      icon: 'RotateCcw',
      color: 'success',
      unit: '%'
    }
  ];

  const getChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-text-secondary';
  };

  const getChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

  const formatValue = (value, unit) => {
    if (unit === '%') return `${value.toFixed(1)}%`;
    if (unit === 'days') return `${value.toFixed(1)} days`;
    return value.toString();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metricCards.map((metric) => (
        <div
          key={metric.id}
          className="bg-surface border border-border rounded-clinical p-6 shadow-clinical hover:shadow-clinical-lg transition-shadow duration-150"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-clinical bg-${metric.color}-50`}>
              <Icon 
                name={metric.icon} 
                size={24} 
                className={`text-${metric.color}`}
              />
            </div>
            {comparisonMode && (
              <div className="text-right">
                <div className="text-xs text-text-secondary">Previous</div>
                <div className="text-sm font-medium text-text-primary">
                  {formatValue(metric.previousValue, metric.unit)}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-text-secondary">
              {metric.title}
            </h3>
            
            <div className="flex items-end justify-between">
              <div className="text-2xl font-heading font-bold text-text-primary">
                {formatValue(metric.value, metric.unit)}
              </div>
              
              <div className={`flex items-center space-x-1 ${getChangeColor(metric.change)}`}>
                <Icon name={getChangeIcon(metric.change)} size={16} />
                <span className="text-sm font-medium">
                  {Math.abs(metric.change).toFixed(1)}%
                </span>
              </div>
            </div>

            {comparisonMode && (
              <div className="pt-2 border-t border-border">
                <div className="text-xs text-text-secondary">
                  vs previous period: {metric.change > 0 ? '+' : ''}{metric.change.toFixed(1)}%
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsStrip;