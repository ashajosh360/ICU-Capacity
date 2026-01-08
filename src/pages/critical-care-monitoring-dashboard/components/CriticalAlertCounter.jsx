import React from 'react';
import Icon from 'components/AppIcon';

const CriticalAlertCounter = ({ alerts, connectionStatus, lastUpdate }) => {
  const criticalCount = alerts.filter(alert => alert.severity === 'critical' && !alert.acknowledged).length;
  const highCount = alerts.filter(alert => alert.severity === 'high' && !alert.acknowledged).length;
  const totalUnacknowledged = alerts.filter(alert => !alert.acknowledged).length;

  const getConnectionStatusColor = () => {
    return connectionStatus === 'connected' ? 'text-success' : 'text-error';
  };

  const getConnectionIcon = () => {
    return connectionStatus === 'connected' ? 'Wifi' : 'WifiOff';
  };

  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-error-50 rounded-clinical">
            <Icon name="AlertTriangle" size={24} className="text-error" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-text-primary">Critical Alerts</h2>
            <p className="text-sm text-text-secondary">Real-time patient monitoring</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name={getConnectionIcon()} size={16} className={getConnectionStatusColor()} />
            <span className={`text-sm font-medium ${getConnectionStatusColor()}`}>
              {connectionStatus === 'connected' ? 'Live' : 'Offline'}
            </span>
          </div>
          <div className="text-xs text-text-secondary">
            Last update: {lastUpdate.toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Critical Alerts */}
        <div className="bg-error-50 rounded-clinical p-4 border border-error-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-error">{criticalCount}</div>
              <div className="text-sm font-medium text-error">Critical</div>
            </div>
            <div className={`w-3 h-3 rounded-full ${criticalCount > 0 ? 'bg-error pulse-critical' : 'bg-error-100'}`}></div>
          </div>
        </div>

        {/* High Priority Alerts */}
        <div className="bg-warning-50 rounded-clinical p-4 border border-warning-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-warning">{highCount}</div>
              <div className="text-sm font-medium text-warning">High Priority</div>
            </div>
            <div className={`w-3 h-3 rounded-full ${highCount > 0 ? 'bg-warning' : 'bg-warning-100'}`}></div>
          </div>
        </div>

        {/* Total Unacknowledged */}
        <div className="bg-primary-50 rounded-clinical p-4 border border-primary-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-primary">{totalUnacknowledged}</div>
              <div className="text-sm font-medium text-primary">Unacknowledged</div>
            </div>
            <Icon name="Bell" size={20} className="text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriticalAlertCounter;