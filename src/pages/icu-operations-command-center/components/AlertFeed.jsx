import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const AlertFeed = ({ alerts }) => {
  const [filter, setFilter] = useState('all');

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    return alert.severity === filter;
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-error bg-error-50 border-error';
      case 'medium':
        return 'text-warning bg-warning-50 border-warning';
      case 'low':
        return 'text-success bg-success-50 border-success';
      default:
        return 'text-text-secondary bg-background border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'AlertCircle';
      case 'low':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'capacity':
        return 'Users';
      case 'ventilator':
        return 'Wind';
      case 'discharge':
        return 'UserCheck';
      default:
        return 'Bell';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="bg-surface rounded-clinical shadow-clinical p-6 h-fit">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-text-primary">
          Live Alerts
        </h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border border-border rounded-clinical text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Alerts</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`
                p-4 rounded-clinical border-l-4 transition-all duration-150
                ${getSeverityColor(alert.severity)}
                ${alert.severity === 'high' ? 'pulse-critical' : ''}
              `}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Icon 
                    name={getSeverityIcon(alert.severity)} 
                    size={20} 
                    className={alert.severity === 'high' ? 'text-error' : 
                              alert.severity === 'medium' ? 'text-warning' : 'text-success'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon 
                      name={getTypeIcon(alert.type)} 
                      size={16} 
                      className="text-text-secondary"
                    />
                    <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">
                      {alert.type}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {formatTimeAgo(alert.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-text-primary leading-relaxed">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-text-secondary">
                      Unit: {alert.unit}
                    </span>
                    <button className="text-xs text-primary hover:text-primary-700 font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
            <p className="text-text-secondary">No alerts matching current filter</p>
          </div>
        )}
      </div>

      {/* Alert Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-text-primary mb-3">
          Alert Summary
        </h4>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-2 bg-error-50 rounded-clinical">
            <div className="text-lg font-bold text-error">
              {alerts.filter(a => a.severity === 'high').length}
            </div>
            <div className="text-xs text-error">High</div>
          </div>
          <div className="p-2 bg-warning-50 rounded-clinical">
            <div className="text-lg font-bold text-warning">
              {alerts.filter(a => a.severity === 'medium').length}
            </div>
            <div className="text-xs text-warning">Medium</div>
          </div>
          <div className="p-2 bg-success-50 rounded-clinical">
            <div className="text-lg font-bold text-success">
              {alerts.filter(a => a.severity === 'low').length}
            </div>
            <div className="text-xs text-success">Low</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertFeed;