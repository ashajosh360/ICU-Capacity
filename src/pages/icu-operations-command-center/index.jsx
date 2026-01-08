import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import KPICard from './components/KPICard';
import BedManagementGrid from './components/BedManagementGrid';
import AlertFeed from './components/AlertFeed';
import CapacityGauge from './components/CapacityGauge';
import UnitSelector from './components/UnitSelector';

const ICUOperationsCommandCenter = () => {
  const [selectedUnit, setSelectedUnit] = useState('ICU-A');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [emergencyAlert, setEmergencyAlert] = useState(null);

  // Mock data for ICU operations
  const icuData = {
    'ICU-A': {
      totalBeds: 24,
      occupiedBeds: 22,
      availableVentilators: 3,
      totalVentilators: 20,
      averageLOS: 4.2,
      dischargeReady: 5,
      capacityPercentage: 92,
      beds: Array.from({ length: 24 }, (_, i) => ({
        id: `A${i + 1}`,
        status: i < 22 ? 'occupied' : 'available',
        patient: i < 22 ? {
          name: `Patient ${i + 1}`,
          age: 45 + (i % 40),
          admissionDate: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
          condition: ['stable', 'critical', 'improving'][i % 3],
          ventilator: i % 3 === 0
        } : null
      }))
    },
    'ICU-B': {
      totalBeds: 20,
      occupiedBeds: 18,
      availableVentilators: 5,
      totalVentilators: 16,
      averageLOS: 3.8,
      dischargeReady: 3,
      capacityPercentage: 90,
      beds: Array.from({ length: 20 }, (_, i) => ({
        id: `B${i + 1}`,
        status: i < 18 ? 'occupied' : 'available',
        patient: i < 18 ? {
          name: `Patient ${i + 1}`,
          age: 35 + (i % 50),
          admissionDate: new Date(Date.now() - (i + 2) * 24 * 60 * 60 * 1000),
          condition: ['stable', 'critical', 'improving'][i % 3],
          ventilator: i % 4 === 0
        } : null
      }))
    }
  };

  const currentData = icuData[selectedUnit];

  const alerts = [
    {
      id: 1,
      type: 'capacity',
      severity: 'high',
      message: `${selectedUnit} capacity at ${currentData.capacityPercentage}% - Consider surge protocols`,
      timestamp: new Date(Date.now() - 300000),
      unit: selectedUnit
    },
    {
      id: 2,
      type: 'ventilator',
      severity: 'medium',
      message: `Low ventilator availability: ${currentData.availableVentilators} remaining`,
      timestamp: new Date(Date.now() - 600000),
      unit: selectedUnit
    },
    {
      id: 3,
      type: 'discharge',
      severity: 'low',
      message: `${currentData.dischargeReady} patients ready for discharge`,
      timestamp: new Date(Date.now() - 900000),
      unit: selectedUnit
    }
  ];

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
        // Simulate connection status changes
        setConnectionStatus(Math.random() > 0.1 ? 'connected' : 'disconnected');
      }, refreshInterval * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval]);

  useEffect(() => {
    // Set emergency alert for high capacity
    if (currentData.capacityPercentage >= 95) {
      setEmergencyAlert({
        type: 'critical',
        message: `CRITICAL: ${selectedUnit} at ${currentData.capacityPercentage}% capacity - Immediate action required`
      });
    } else if (currentData.capacityPercentage >= 90) {
      setEmergencyAlert({
        type: 'warning',
        message: `WARNING: ${selectedUnit} approaching capacity at ${currentData.capacityPercentage}%`
      });
    } else {
      setEmergencyAlert(null);
    }
  }, [selectedUnit, currentData.capacityPercentage]);

  const kpiData = [
    {
      title: 'Bed Occupancy',
      value: `${currentData.occupiedBeds}/${currentData.totalBeds}`,
      percentage: currentData.capacityPercentage,
      trend: 'up',
      status: currentData.capacityPercentage >= 90 ? 'critical' : currentData.capacityPercentage >= 80 ? 'warning' : 'normal',
      icon: 'Bed'
    },
    {
      title: 'Available Ventilators',
      value: currentData.availableVentilators,
      total: currentData.totalVentilators,
      percentage: (currentData.availableVentilators / currentData.totalVentilators) * 100,
      trend: 'down',
      status: currentData.availableVentilators <= 3 ? 'critical' : currentData.availableVentilators <= 5 ? 'warning' : 'normal',
      icon: 'Wind'
    },
    {
      title: 'Average Length of Stay',
      value: `${currentData.averageLOS} days`,
      trend: 'stable',
      status: currentData.averageLOS > 5 ? 'warning' : 'normal',
      icon: 'Calendar'
    },
    {
      title: 'Discharge Ready',
      value: currentData.dischargeReady,
      trend: 'up',
      status: currentData.dischargeReady > 0 ? 'normal' : 'warning',
      icon: 'UserCheck'
    }
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Emergency Alert Banner */}
        {emergencyAlert && (
          <div className={`
            p-4 rounded-clinical border-l-4 flex items-center justify-between
            ${emergencyAlert.type === 'critical' ?'bg-error-50 border-error text-error' :'bg-warning-50 border-warning text-warning'
            }
          `}>
            <div className="flex items-center space-x-3">
              <Icon 
                name={emergencyAlert.type === 'critical' ? 'AlertTriangle' : 'AlertCircle'} 
                size={24} 
                className={emergencyAlert.type === 'critical' ? 'text-error pulse-critical' : 'text-warning'}
              />
              <span className="font-medium">{emergencyAlert.message}</span>
            </div>
            <button 
              onClick={() => setEmergencyAlert(null)}
              className="text-current hover:opacity-70"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        )}

        {/* Header Controls */}
        <div className="bg-surface rounded-clinical shadow-clinical p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-heading font-bold text-text-primary">
                ICU Operations Command Center
              </h1>
              <div className={`
                flex items-center space-x-2 px-3 py-1 rounded-full text-sm
                ${connectionStatus === 'connected' ?'bg-success-100 text-success' :'bg-error-100 text-error'
                }
              `}>
                <Icon 
                  name={connectionStatus === 'connected' ? 'Wifi' : 'WifiOff'} 
                  size={16} 
                />
                <span className="font-medium">
                  {connectionStatus === 'connected' ? 'Live' : 'Offline'}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <UnitSelector 
                selectedUnit={selectedUnit}
                onUnitChange={setSelectedUnit}
                units={Object.keys(icuData)}
              />
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-text-secondary">
                    Auto-refresh
                  </label>
                  <button
                    onClick={() => setAutoRefresh(!autoRefresh)}
                    className={`
                      relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                      ${autoRefresh ? 'bg-primary' : 'bg-border'}
                    `}
                  >
                    <span className={`
                      inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                      ${autoRefresh ? 'translate-x-6' : 'translate-x-1'}
                    `} />
                  </button>
                </div>

                <select
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className="px-3 py-2 border border-border rounded-clinical text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  disabled={!autoRefresh}
                >
                  <option value={30}>30s</option>
                  <option value={60}>60s</option>
                </select>

                <div className="text-xs text-text-secondary">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <KPICard key={index} {...kpi} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Bed Management Grid */}
          <div className="xl:col-span-2">
            <BedManagementGrid 
              beds={currentData.beds}
              unit={selectedUnit}
            />
          </div>

          {/* Alert Feed */}
          <div className="xl:col-span-1">
            <AlertFeed alerts={alerts} />
          </div>
        </div>

        {/* Capacity Gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CapacityGauge 
            percentage={currentData.capacityPercentage}
            unit={selectedUnit}
          />
          
          {/* Quick Actions */}
          <div className="bg-surface rounded-clinical shadow-clinical p-6">
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 p-4 border border-border rounded-clinical hover:bg-primary-50 transition-colors">
                <Icon name="UserPlus" size={20} className="text-primary" />
                <span className="text-sm font-medium">Admit Patient</span>
              </button>
              <button className="flex items-center justify-center space-x-2 p-4 border border-border rounded-clinical hover:bg-secondary-50 transition-colors">
                <Icon name="UserCheck" size={20} className="text-secondary" />
                <span className="text-sm font-medium">Discharge Patient</span>
              </button>
              <button className="flex items-center justify-center space-x-2 p-4 border border-border rounded-clinical hover:bg-warning-50 transition-colors">
                <Icon name="ArrowRightLeft" size={20} className="text-warning" />
                <span className="text-sm font-medium">Transfer Patient</span>
              </button>
              <button className="flex items-center justify-center space-x-2 p-4 border border-border rounded-clinical hover:bg-error-50 transition-colors">
                <Icon name="AlertTriangle" size={20} className="text-error" />
                <span className="text-sm font-medium">Emergency Alert</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICUOperationsCommandCenter;