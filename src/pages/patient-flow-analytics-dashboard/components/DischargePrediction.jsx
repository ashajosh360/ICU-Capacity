import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const DischargePrediction = ({ department }) => {
  const [sortBy, setSortBy] = useState('score');
  const [filterRisk, setFilterRisk] = useState('all');

  // Mock discharge prediction data
  const mockPredictions = [
    {
      id: 'P001',
      patientId: 'ICU-2024-001',
      name: 'John D.',
      age: 67,
      diagnosis: 'Post-surgical recovery',
      admissionDate: '2024-01-10',
      currentLOS: 4,
      predictedDischarge: '2024-01-16',
      dischargeScore: 92,
      riskLevel: 'low',
      factors: ['Stable vitals', 'Good recovery', 'Family support'],
      bedType: 'ICU'
    },
    {
      id: 'P002',
      patientId: 'ICU-2024-002',
      name: 'Sarah M.',
      age: 45,
      diagnosis: 'Cardiac monitoring',
      admissionDate: '2024-01-12',
      currentLOS: 2,
      predictedDischarge: '2024-01-15',
      dischargeScore: 88,
      riskLevel: 'low',
      factors: ['Improving condition', 'Medication response'],
      bedType: 'ICU'
    },
    {
      id: 'P003',
      patientId: 'ICU-2024-003',
      name: 'Robert K.',
      age: 72,
      diagnosis: 'Respiratory support',
      admissionDate: '2024-01-08',
      currentLOS: 6,
      predictedDischarge: '2024-01-18',
      dischargeScore: 65,
      riskLevel: 'medium',
      factors: ['Slow recovery', 'Comorbidities'],
      bedType: 'ICU'
    },
    {
      id: 'P004',
      patientId: 'ICU-2024-004',
      name: 'Maria L.',
      age: 58,
      diagnosis: 'Multi-organ support',
      admissionDate: '2024-01-05',
      currentLOS: 9,
      predictedDischarge: '2024-01-22',
      dischargeScore: 35,
      riskLevel: 'high',
      factors: ['Complex condition', 'Extended care needed'],
      bedType: 'ICU'
    },
    {
      id: 'P005',
      patientId: 'ICU-2024-005',
      name: 'David W.',
      age: 41,
      diagnosis: 'Trauma recovery',
      admissionDate: '2024-01-11',
      currentLOS: 3,
      predictedDischarge: '2024-01-17',
      dischargeScore: 78,
      riskLevel: 'low',
      factors: ['Young age', 'Good response'],
      bedType: 'ICU'
    }
  ];

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return 'text-success bg-success-50';
      case 'medium':
        return 'text-warning bg-warning-50';
      case 'high':
        return 'text-error bg-error-50';
      default:
        return 'text-text-secondary bg-background';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const sortedPredictions = [...mockPredictions].sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.dischargeScore - a.dischargeScore;
      case 'date':
        return new Date(a.predictedDischarge) - new Date(b.predictedDischarge);
      case 'los':
        return b.currentLOS - a.currentLOS;
      default:
        return 0;
    }
  });

  const filteredPredictions = sortedPredictions.filter(prediction => {
    if (filterRisk === 'all') return true;
    return prediction.riskLevel === filterRisk;
  });

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDaysUntilDischarge = (dischargeDate) => {
    const today = new Date();
    const discharge = new Date(dischargeDate);
    const diffTime = discharge - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-surface border border-border rounded-clinical p-6 shadow-clinical h-fit">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-heading font-semibold text-text-primary">
            Discharge Predictions
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            AI-powered discharge likelihood analysis
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={20} className="text-primary" />
          <span className="text-xs text-primary font-medium">AI Insights</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 mb-4">
        <div className="flex items-center space-x-2">
          <label className="text-xs font-medium text-text-primary">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-2 py-1 border border-border rounded text-xs bg-surface text-text-primary focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            <option value="score">Discharge Score</option>
            <option value="date">Predicted Date</option>
            <option value="los">Length of Stay</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="text-xs font-medium text-text-primary">Risk:</label>
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="px-2 py-1 border border-border rounded text-xs bg-surface text-text-primary focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            <option value="all">All Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      {/* Predictions List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredPredictions.map((prediction) => (
          <div
            key={prediction.id}
            className="border border-border rounded-clinical p-4 hover:bg-primary-50 transition-colors duration-150 cursor-pointer"
          >
            {/* Patient Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">
                    {prediction.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-medium text-text-primary">
                    {prediction.name}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {prediction.patientId} • Age {prediction.age}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-lg font-bold ${getScoreColor(prediction.dischargeScore)}`}>
                  {prediction.dischargeScore}%
                </div>
                <div className="text-xs text-text-secondary">Score</div>
              </div>
            </div>

            {/* Prediction Details */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <div className="text-xs text-text-secondary">Current LOS</div>
                <div className="text-sm font-medium text-text-primary">
                  {prediction.currentLOS} days
                </div>
              </div>
              <div>
                <div className="text-xs text-text-secondary">Predicted Discharge</div>
                <div className="text-sm font-medium text-text-primary">
                  {formatDate(prediction.predictedDischarge)}
                  <span className="text-xs text-text-secondary ml-1">
                    ({getDaysUntilDischarge(prediction.predictedDischarge)}d)
                  </span>
                </div>
              </div>
            </div>

            {/* Risk Level */}
            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(prediction.riskLevel)}`}>
                {prediction.riskLevel.charAt(0).toUpperCase() + prediction.riskLevel.slice(1)} Risk
              </span>
              
              <button className="text-xs text-primary hover:text-primary-700 font-medium">
                View Details
              </button>
            </div>

            {/* Key Factors */}
            <div className="mt-3 pt-3 border-t border-border">
              <div className="text-xs text-text-secondary mb-1">Key Factors:</div>
              <div className="flex flex-wrap gap-1">
                {prediction.factors.slice(0, 2).map((factor, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-background rounded text-xs text-text-secondary"
                  >
                    {factor}
                  </span>
                ))}
                {prediction.factors.length > 2 && (
                  <span className="px-2 py-1 bg-background rounded text-xs text-text-secondary">
                    +{prediction.factors.length - 2} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-success">
              {filteredPredictions.filter(p => p.riskLevel === 'low').length}
            </div>
            <div className="text-xs text-text-secondary">Low Risk</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-warning">
              {filteredPredictions.filter(p => p.riskLevel === 'medium').length}
            </div>
            <div className="text-xs text-text-secondary">Medium Risk</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-error">
              {filteredPredictions.filter(p => p.riskLevel === 'high').length}
            </div>
            <div className="text-xs text-text-secondary">High Risk</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DischargePrediction;