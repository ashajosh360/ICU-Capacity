import React from 'react';
import Icon from 'components/AppIcon';

const AlertQueue = ({ alerts, onAlertAcknowledge }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-l-error bg-error-50';
      case 'high':
        return 'border-l-warning bg-warning-50';
      case 'medium':
        return 'border-l-secondary bg-secondary-50';
      default:
        return 'border-l-text-secondary bg-background';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'high':
        return 'AlertCircle';
      case 'medium':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'vital_signs':
        return 'Heart';
      case 'equipment':
        return 'Settings';
      case 'medication':
        return 'Pill';
      default:
        return 'Bell';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const sortedAlerts = [...alerts].sort((a, b) => {
    // Sort by severity first, then by timestamp
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    if (severityOrder[a.severity] !== severityOrder[b.severity]) {
      return severityOrder[a.severity] - severityOrder[b.severity];
    }
    return b.timestamp - a.timestamp;
  });

  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border h-fit">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={20} className="text-primary" />
            <h3 className="font-heading font-semibold text-text-primary">Alert Queue</h3>
          </div>
          <span className="text-sm text-text-secondary">
            {alerts.filter(a => !a.acknowledged).length} active
          </span>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {sortedAlerts.length === 0 ? (
          <div className="p-6 text-center">
            <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-2" />
            <p className="text-text-secondary">No active alerts</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {sortedAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`border-l-4 rounded-r-clinical p-3 transition-all duration-150 ${
                  getSeverityColor(alert.severity)
                } ${alert.acknowledged ? 'opacity-50' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getSeverityIcon(alert.severity)} 
                      size={16} 
                      className={`${
                        alert.severity === 'critical' ? 'text-error' :
                        alert.severity === 'high'? 'text-warning' : 'text-secondary'
                      }`}
                    />
                    <Icon name={getTypeIcon(alert.type)} size={14} className="text-text-secondary" />
                  </div>
                  <span className="text-xs text-text-secondary">
                    {formatTimeAgo(alert.timestamp)}
                  </span>
                </div>

                <div className="mb-2">
                  <div className="font-medium text-text-primary text-sm mb-1">
                    {alert.patientName} - {alert.room}
                  </div>
                  <p className="text-sm text-text-secondary">{alert.message}</p>
                </div>

                {!alert.acknowledged && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onAlertAcknowledge(alert.id)}
                      className="flex-1 bg-primary text-white px-3 py-1 rounded-clinical text-xs font-medium hover:bg-primary-700 transition-colors duration-150"
                    >
                      Acknowledge
                    </button>
                    <button className="px-3 py-1 border border-border rounded-clinical text-xs font-medium text-text-primary hover:bg-primary-50 transition-colors duration-150">
                      View
                    </button>
                  </div>
                )}

                {alert.acknowledged && (
                  <div className="flex items-center space-x-2 text-xs text-success">
                    <Icon name="Check" size={12} />
                    <span>Acknowledged</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border">
        <button className="w-full bg-surface border border-border text-text-primary px-4 py-2 rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150 flex items-center justify-center space-x-2">
          <Icon name="RefreshCw" size={16} />
          <span>Refresh Alerts</span>
        </button>
      </div>
    </div>
  );
};

export default AlertQueue;