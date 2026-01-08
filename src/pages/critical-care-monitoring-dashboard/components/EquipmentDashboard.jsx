import React from 'react';
import Icon from 'components/AppIcon';

const EquipmentDashboard = ({ equipment }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'critical':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'normal':
        return 'bg-success-50 text-success border-success-100';
      case 'warning':
        return 'bg-warning-50 text-warning border-warning-100';
      case 'critical':
        return 'bg-error-50 text-error border-error-100';
      default:
        return 'bg-background text-text-secondary border-border';
    }
  };

  const calculateUtilization = (inUse, total) => {
    return Math.round((inUse / total) * 100);
  };

  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-secondary-50 rounded-clinical">
          <Icon name="Settings" size={24} className="text-secondary" />
        </div>
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary">Equipment Utilization</h2>
          <p className="text-sm text-text-secondary">Real-time equipment status and availability</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Ventilators */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Wind" size={20} className="text-primary" />
              <h3 className="font-medium text-text-primary">Ventilators</h3>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(equipment.ventilators.status)}`}>
              {equipment.ventilators.status}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">In Use:</span>
              <span className="font-medium text-text-primary">{equipment.ventilators.inUse}/{equipment.ventilators.total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Available:</span>
              <span className="font-medium text-success">{equipment.ventilators.available}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Maintenance:</span>
              <span className="font-medium text-warning">{equipment.ventilators.maintenance}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Utilization</span>
              <span>{calculateUtilization(equipment.ventilators.inUse, equipment.ventilators.total)}%</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${calculateUtilization(equipment.ventilators.inUse, equipment.ventilators.total)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* IV Pumps */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Droplets" size={20} className="text-secondary" />
              <h3 className="font-medium text-text-primary">IV Pumps</h3>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(equipment.ivPumps.status)}`}>
              {equipment.ivPumps.status}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">In Use:</span>
              <span className="font-medium text-text-primary">{equipment.ivPumps.inUse}/{equipment.ivPumps.total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Available:</span>
              <span className="font-medium text-success">{equipment.ivPumps.available}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Maintenance:</span>
              <span className="font-medium text-warning">{equipment.ivPumps.maintenance}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Utilization</span>
              <span>{calculateUtilization(equipment.ivPumps.inUse, equipment.ivPumps.total)}%</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div 
                className="bg-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${calculateUtilization(equipment.ivPumps.inUse, equipment.ivPumps.total)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Monitors */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Monitor" size={20} className="text-warning" />
              <h3 className="font-medium text-text-primary">Monitors</h3>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(equipment.monitors.status)}`}>
              {equipment.monitors.status}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">In Use:</span>
              <span className="font-medium text-text-primary">{equipment.monitors.inUse}/{equipment.monitors.total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Available:</span>
              <span className="font-medium text-success">{equipment.monitors.available}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Maintenance:</span>
              <span className="font-medium text-warning">{equipment.monitors.maintenance}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Utilization</span>
              <span>{calculateUtilization(equipment.monitors.inUse, equipment.monitors.total)}%</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div 
                className="bg-warning h-2 rounded-full transition-all duration-300"
                style={{ width: `${calculateUtilization(equipment.monitors.inUse, equipment.monitors.total)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Oxygen Supply */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={20} className="text-error" />
              <h3 className="font-medium text-text-primary">Oxygen Supply</h3>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(equipment.oxygenSupply.status)}`}>
              {equipment.oxygenSupply.status}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Pressure:</span>
              <span className="font-medium text-text-primary">{equipment.oxygenSupply.pressure} PSI</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Flow Rate:</span>
              <span className="font-medium text-success">{equipment.oxygenSupply.flowRate}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Backup:</span>
              <span className="font-medium text-success">{equipment.oxygenSupply.backup}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>System Status</span>
              <span className="text-success">Operational</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div className="bg-success h-2 rounded-full w-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-clinical text-sm font-medium hover:bg-primary-700 transition-colors duration-150">
            <Icon name="RefreshCw" size={16} />
            <span>Refresh Status</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border text-text-primary rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150">
            <Icon name="Calendar" size={16} />
            <span>Schedule Maintenance</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border text-text-primary rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150">
            <Icon name="Download" size={16} />
            <span>Export Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentDashboard;