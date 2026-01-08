import React, { useState, useEffect } from 'react';

import UnitSelector from './components/UnitSelector';
import CriticalAlertCounter from './components/CriticalAlertCounter';
import EmergencyEscalation from './components/EmergencyEscalation';
import MetricCard from './components/MetricCard';
import VitalSignsGrid from './components/VitalSignsGrid';
import AlertQueue from './components/AlertQueue';
import EquipmentDashboard from './components/EquipmentDashboard';

const CriticalCareMonitoringDashboard = () => {
  const [selectedUnit, setSelectedUnit] = useState('ICU-A');
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [expandedPatient, setExpandedPatient] = useState(null);

  // Mock data for ICU units
  const icuUnits = [
    { id: 'ICU-A', name: 'ICU-A', beds: 20, occupied: 18 },
    { id: 'ICU-B', name: 'ICU-B', beds: 16, occupied: 14 },
    { id: 'CVICU', name: 'CVICU', beds: 12, occupied: 11 },
    { id: 'NICU', name: 'NICU', beds: 24, occupied: 20 }
  ];

  // Mock critical alerts data
  const criticalAlerts = [
    {
      id: 1,
      patientId: 'P001',
      patientName: 'John Smith',
      room: 'ICU-A-101',
      severity: 'critical',
      type: 'vital_signs',
      message: 'Heart rate >150 BPM for 5 minutes',
      timestamp: new Date(Date.now() - 300000),
      acknowledged: false
    },
    {
      id: 2,
      patientId: 'P015',
      patientName: 'Maria Garcia',
      room: 'ICU-A-115',
      severity: 'high',
      type: 'equipment',
      message: 'Ventilator alarm - High pressure',
      timestamp: new Date(Date.now() - 180000),
      acknowledged: false
    },
    {
      id: 3,
      patientId: 'P008',
      patientName: 'Robert Johnson',
      room: 'ICU-A-108',
      severity: 'medium',
      type: 'medication',
      message: 'Medication due in 15 minutes',
      timestamp: new Date(Date.now() - 120000),
      acknowledged: true
    }
  ];

  // Mock metrics data
  const metricsData = {
    activeVentilators: { current: 14, total: 20, trend: 'stable' },
    immediateAttention: { count: 3, trend: 'increasing' },
    vitalStability: { score: 87, trend: 'improving' },
    medicationAlerts: { count: 8, urgent: 2 },
    equipmentMaintenance: { due: 3, overdue: 1 },
    oxygenSaturation: { average: 96.2, trend: 'stable' }
  };

  // Mock patient vital signs data
  const patientsData = [
    {
      id: 'P001',
      name: 'John Smith',
      room: 'ICU-A-101',
      age: 67,
      condition: 'Post-operative cardiac surgery',
      status: 'critical',
      vitals: {
        heartRate: { current: 156, normal: [60, 100], trend: 'increasing', history: [145, 148, 152, 156] },
        bloodPressure: { systolic: 180, diastolic: 95, normal: [120, 80], trend: 'high' },
        oxygenSat: { current: 94, normal: [95, 100], trend: 'decreasing', history: [97, 96, 95, 94] },
        respRate: { current: 28, normal: [12, 20], trend: 'high', history: [24, 26, 27, 28] },
        temperature: { current: 38.2, normal: [36.1, 37.2], trend: 'high' }
      },
      equipment: ['Ventilator', 'Cardiac Monitor', 'IV Pump'],
      lastUpdate: new Date(Date.now() - 30000)
    },
    {
      id: 'P002',
      name: 'Sarah Wilson',
      room: 'ICU-A-102',
      age: 45,
      condition: 'Respiratory failure',
      status: 'stable',
      vitals: {
        heartRate: { current: 78, normal: [60, 100], trend: 'stable', history: [76, 77, 78, 78] },
        bloodPressure: { systolic: 125, diastolic: 82, normal: [120, 80], trend: 'normal' },
        oxygenSat: { current: 98, normal: [95, 100], trend: 'stable', history: [97, 98, 98, 98] },
        respRate: { current: 16, normal: [12, 20], trend: 'normal', history: [15, 16, 16, 16] },
        temperature: { current: 36.8, normal: [36.1, 37.2], trend: 'normal' }
      },
      equipment: ['Ventilator', 'Pulse Oximeter'],
      lastUpdate: new Date(Date.now() - 45000)
    },
    {
      id: 'P003',
      name: 'Michael Brown',
      room: 'ICU-A-103',
      age: 72,
      condition: 'Sepsis',
      status: 'improving',
      vitals: {
        heartRate: { current: 92, normal: [60, 100], trend: 'decreasing', history: [98, 95, 93, 92] },
        bloodPressure: { systolic: 110, diastolic: 70, normal: [120, 80], trend: 'low' },
        oxygenSat: { current: 96, normal: [95, 100], trend: 'improving', history: [94, 95, 96, 96] },
        respRate: { current: 18, normal: [12, 20], trend: 'normal', history: [20, 19, 18, 18] },
        temperature: { current: 37.1, normal: [36.1, 37.2], trend: 'improving' }
      },
      equipment: ['Cardiac Monitor', 'IV Pump', 'Oxygen'],
      lastUpdate: new Date(Date.now() - 60000)
    },
    {
      id: 'P004',
      name: 'Emily Davis',
      room: 'ICU-A-104',
      age: 34,
      condition: 'Trauma - Multiple injuries',
      status: 'critical',
      vitals: {
        heartRate: { current: 118, normal: [60, 100], trend: 'high', history: [115, 116, 117, 118] },
        bloodPressure: { systolic: 90, diastolic: 55, normal: [120, 80], trend: 'low' },
        oxygenSat: { current: 92, normal: [95, 100], trend: 'critical', history: [94, 93, 92, 92] },
        respRate: { current: 24, normal: [12, 20], trend: 'high', history: [22, 23, 24, 24] },
        temperature: { current: 35.8, normal: [36.1, 37.2], trend: 'low' }
      },
      equipment: ['Ventilator', 'Cardiac Monitor', 'IV Pump', 'Blood Pressure Monitor'],
      lastUpdate: new Date(Date.now() - 15000)
    }
  ];

  // Mock equipment data
  const equipmentData = {
    ventilators: {
      total: 20,
      available: 6,
      inUse: 14,
      maintenance: 0,
      status: 'normal'
    },
    ivPumps: {
      total: 35,
      available: 8,
      inUse: 25,
      maintenance: 2,
      status: 'normal'
    },
    monitors: {
      total: 25,
      available: 3,
      inUse: 20,
      maintenance: 2,
      status: 'warning'
    },
    oxygenSupply: {
      pressure: 95,
      flowRate: 'Normal',
      backup: 'Available',
      status: 'normal'
    }
  };

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate connection status changes
      setConnectionStatus(Math.random() > 0.05 ? 'connected' : 'disconnected');
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handlePatientClick = (patientId) => {
    setExpandedPatient(expandedPatient === patientId ? null : patientId);
  };

  const handleAlertAcknowledge = (alertId) => {
    // Handle alert acknowledgment
    console.log('Alert acknowledged:', alertId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'text-error';
      case 'stable':
        return 'text-success';
      case 'improving':
        return 'text-secondary';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section - Improved responsiveness */}
        <div className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-16 gap-4 lg:gap-6">
          {/* Unit Selector */}
          <div className="lg:col-span-3 xl:col-span-4">
            <UnitSelector 
              units={icuUnits}
              selectedUnit={selectedUnit}
              onUnitChange={setSelectedUnit}
            />
          </div>

          {/* Critical Alert Counter */}
          <div className="lg:col-span-6 xl:col-span-8">
            <CriticalAlertCounter 
              alerts={criticalAlerts}
              connectionStatus={connectionStatus}
              lastUpdate={lastUpdate}
            />
          </div>

          {/* Emergency Escalation */}
          <div className="lg:col-span-3 xl:col-span-4">
            <EmergencyEscalation />
          </div>
        </div>

        {/* Metrics Cards Row - Improved grid responsiveness */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          <MetricCard
            title="Active Ventilators"
            value={`${metricsData.activeVentilators.current}/${metricsData.activeVentilators.total}`}
            trend={metricsData.activeVentilators.trend}
            icon="Activity"
            color="primary"
          />
          <MetricCard
            title="Immediate Attention"
            value={metricsData.immediateAttention.count}
            trend={metricsData.immediateAttention.trend}
            icon="AlertTriangle"
            color="error"
          />
          <MetricCard
            title="Vital Stability Score"
            value={`${metricsData.vitalStability.score}%`}
            trend={metricsData.vitalStability.trend}
            icon="Heart"
            color="success"
          />
          <MetricCard
            title="Medication Alerts"
            value={metricsData.medicationAlerts.count}
            subValue={`${metricsData.medicationAlerts.urgent} urgent`}
            icon="Pill"
            color="warning"
          />
          <MetricCard
            title="Equipment Maintenance"
            value={metricsData.equipmentMaintenance.due}
            subValue={`${metricsData.equipmentMaintenance.overdue} overdue`}
            icon="Settings"
            color="secondary"
          />
          <MetricCard
            title="Avg O2 Saturation"
            value={`${metricsData.oxygenSaturation.average}%`}
            trend={metricsData.oxygenSaturation.trend}
            icon="Wind"
            color="primary"
          />
        </div>

        {/* Main Content Area - Fixed grid layout */}
        <div className="grid grid-cols-1 xl:grid-cols-16 gap-4 lg:gap-6">
          {/* Vital Signs Grid - Proper grid span */}
          <div className="xl:col-span-12 order-1">
            <VitalSignsGrid
              patients={patientsData}
              expandedPatient={expandedPatient}
              onPatientClick={handlePatientClick}
              getStatusColor={getStatusColor}
            />
          </div>

          {/* Alert Queue Sidebar - Proper grid span */}
          <div className="xl:col-span-4 order-2">
            <AlertQueue
              alerts={criticalAlerts}
              onAlertAcknowledge={handleAlertAcknowledge}
            />
          </div>
        </div>

        {/* Equipment Dashboard - Improved spacing */}
        <div className="mt-6 lg:mt-8">
          <EquipmentDashboard equipment={equipmentData} />
        </div>
      </div>
    </div>
  );
};

export default CriticalCareMonitoringDashboard;