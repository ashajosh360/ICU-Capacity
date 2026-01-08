import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const SurgeCapacityPlanning = () => {
  const [admissionRate, setAdmissionRate] = useState(75);
  const [staffAvailability, setStaffAvailability] = useState(85);
  const [equipmentAvailability, setEquipmentAvailability] = useState(90);
  const [selectedScenario, setSelectedScenario] = useState('normal');

  const scenarios = [
    { id: 'normal', label: 'Normal Operations', icon: 'Activity', color: 'text-success' },
    { id: 'moderate', label: 'Moderate Surge', icon: 'TrendingUp', color: 'text-warning' },
    { id: 'high', label: 'High Surge', icon: 'AlertTriangle', color: 'text-error' },
    { id: 'critical', label: 'Critical Surge', icon: 'AlertCircle', color: 'text-error' }
  ];

  const calculateCapacity = () => {
    const baseCapacity = 24; // Total ICU beds
    const utilizationFactor = (admissionRate / 100) * (staffAvailability / 100) * (equipmentAvailability / 100);
    return Math.round(baseCapacity * utilizationFactor);
  };

  const getCapacityStatus = () => {
    const capacity = calculateCapacity();
    if (capacity >= 22) return { status: 'optimal', color: 'text-success', icon: 'CheckCircle' };
    if (capacity >= 18) return { status: 'good', color: 'text-success', icon: 'Check' };
    if (capacity >= 15) return { status: 'warning', color: 'text-warning', icon: 'AlertTriangle' };
    return { status: 'critical', color: 'text-error', icon: 'AlertCircle' };
  };

  const getRecommendations = () => {
    const capacity = calculateCapacity();
    const recommendations = [];

    if (admissionRate > 80) {
      recommendations.push('Consider implementing admission criteria to manage patient flow');
    }
    if (staffAvailability < 80) {
      recommendations.push('Activate on-call staff or consider temporary staffing solutions');
    }
    if (equipmentAvailability < 85) {
      recommendations.push('Prepare backup equipment and consider equipment redistribution');
    }
    if (capacity < 18) {
      recommendations.push('Activate surge capacity protocols and prepare overflow areas');
    }

    return recommendations;
  };

  const handleScenarioChange = (scenario) => {
    setSelectedScenario(scenario);
    
    switch (scenario) {
      case 'normal':
        setAdmissionRate(75);
        setStaffAvailability(85);
        setEquipmentAvailability(90);
        break;
      case 'moderate':
        setAdmissionRate(85);
        setStaffAvailability(80);
        setEquipmentAvailability(85);
        break;
      case 'high':
        setAdmissionRate(95);
        setStaffAvailability(75);
        setEquipmentAvailability(80);
        break;
      case 'critical':
        setAdmissionRate(100);
        setStaffAvailability(70);
        setEquipmentAvailability(75);
        break;
      default:
        break;
    }
  };

  const capacityStatus = getCapacityStatus();
  const recommendations = getRecommendations();

  return (
    <div className="bg-surface rounded-clinical border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
            Surge Capacity Planning
          </h3>
          <p className="text-sm text-text-secondary">
            Interactive modeling for different surge scenarios and resource allocation
          </p>
        </div>
        <Icon name="Settings" size={20} className="text-primary" />
      </div>

      {/* Scenario Selection */}
      <div className="mb-8">
        <h4 className="text-sm font-medium text-text-primary mb-4">Scenario Planning</h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => handleScenarioChange(scenario.id)}
              className={`
                flex items-center space-x-2 p-3 rounded-clinical border transition-all duration-150
                ${selectedScenario === scenario.id
                  ? 'bg-primary text-white border-primary' :'bg-background text-text-secondary border-border hover:bg-primary-50'
                }
              `}
            >
              <Icon 
                name={scenario.icon} 
                size={16} 
                className={selectedScenario === scenario.id ? 'text-white' : scenario.color}
              />
              <span className="text-sm font-medium">{scenario.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sliders */}
        <div className="space-y-6">
          <h4 className="text-sm font-medium text-text-primary">Resource Parameters</h4>
          
          {/* Admission Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-secondary">Admission Rate</label>
              <span className="text-sm font-medium text-text-primary">{admissionRate}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={admissionRate}
              onChange={(e) => setAdmissionRate(parseInt(e.target.value))}
              className="w-full h-2 bg-background rounded-clinical appearance-none cursor-pointer slider"
            />
          </div>

          {/* Staff Availability */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-secondary">Staff Availability</label>
              <span className="text-sm font-medium text-text-primary">{staffAvailability}%</span>
            </div>
            <input
              type="range"
              min="60"
              max="100"
              value={staffAvailability}
              onChange={(e) => setStaffAvailability(parseInt(e.target.value))}
              className="w-full h-2 bg-background rounded-clinical appearance-none cursor-pointer slider"
            />
          </div>

          {/* Equipment Availability */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-text-secondary">Equipment Availability</label>
              <span className="text-sm font-medium text-text-primary">{equipmentAvailability}%</span>
            </div>
            <input
              type="range"
              min="70"
              max="100"
              value={equipmentAvailability}
              onChange={(e) => setEquipmentAvailability(parseInt(e.target.value))}
              className="w-full h-2 bg-background rounded-clinical appearance-none cursor-pointer slider"
            />
          </div>
        </div>

        {/* Capacity Results */}
        <div className="space-y-6">
          <h4 className="text-sm font-medium text-text-primary">Capacity Analysis</h4>
          
          {/* Capacity Gauge */}
          <div className="bg-background rounded-clinical p-6 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name={capacityStatus.icon} size={24} className={capacityStatus.color} />
              <span className={`text-lg font-semibold ${capacityStatus.color}`}>
                {capacityStatus.status.toUpperCase()}
              </span>
            </div>
            
            <div className="text-4xl font-bold text-text-primary mb-2">
              {calculateCapacity()}
            </div>
            <div className="text-sm text-text-secondary mb-4">
              Available Beds (out of 24)
            </div>
            
            {/* Capacity Bar */}
            <div className="w-full bg-border rounded-full h-3 mb-4">
              <div 
                className={`h-3 rounded-full transition-all duration-300 ${
                  capacityStatus.status === 'optimal' || capacityStatus.status === 'good' ? 'bg-success' :
                  capacityStatus.status === 'warning' ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${(calculateCapacity() / 24) * 100}%` }}
              />
            </div>
            
            <div className="text-xs text-text-secondary">
              {Math.round((calculateCapacity() / 24) * 100)}% of total capacity
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background rounded-clinical p-4 text-center">
              <div className="text-lg font-bold text-text-primary">
                {24 - calculateCapacity()}
              </div>
              <div className="text-xs text-text-secondary">Occupied Beds</div>
            </div>
            <div className="bg-background rounded-clinical p-4 text-center">
              <div className="text-lg font-bold text-primary">
                {Math.round((admissionRate * staffAvailability * equipmentAvailability) / 10000 * 100)}%
              </div>
              <div className="text-xs text-text-secondary">Efficiency Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-warning-50 border border-warning-100 rounded-clinical p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span className="text-sm font-medium text-text-primary">Recommendations</span>
          </div>
          <ul className="space-y-2">
            {recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="ArrowRight" size={14} className="text-warning mt-0.5" />
                <span className="text-sm text-text-secondary">{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SurgeCapacityPlanning;