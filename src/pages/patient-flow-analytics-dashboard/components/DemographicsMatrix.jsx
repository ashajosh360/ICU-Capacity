import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const DemographicsMatrix = ({ dateRange, department }) => {
  const [selectedView, setSelectedView] = useState('age');
  const [showDetails, setShowDetails] = useState(false);

  // Mock demographics data
  const mockDemographicsData = {
    age: {
      title: 'Length of Stay by Age Groups',
      data: [
        { category: '18-30', avgLOS: 2.8, count: 45, percentage: 15.2 },
        { category: '31-45', avgLOS: 3.2, count: 67, percentage: 22.6 },
        { category: '46-60', avgLOS: 4.1, count: 89, percentage: 30.1 },
        { category: '61-75', avgLOS: 5.3, count: 72, percentage: 24.3 },
        { category: '75+', avgLOS: 6.8, count: 23, percentage: 7.8 }
      ]
    },
    diagnosis: {
      title: 'Length of Stay by Diagnosis Categories',
      data: [
        { category: 'Cardiovascular', avgLOS: 4.2, count: 78, percentage: 26.4 },
        { category: 'Respiratory', avgLOS: 5.1, count: 56, percentage: 18.9 },
        { category: 'Post-Surgical', avgLOS: 3.8, count: 89, percentage: 30.1 },
        { category: 'Neurological', avgLOS: 6.2, count: 34, percentage: 11.5 },
        { category: 'Multi-Organ', avgLOS: 8.4, count: 39, percentage: 13.2 }
      ]
    },
    admission: {
      title: 'Length of Stay by Admission Source',
      data: [
        { category: 'Emergency Dept', avgLOS: 4.8, count: 134, percentage: 45.3 },
        { category: 'Scheduled Surgery', avgLOS: 3.2, count: 89, percentage: 30.1 },
        { category: 'Transfer', avgLOS: 6.1, count: 45, percentage: 15.2 },
        { category: 'Direct Admission', avgLOS: 4.5, count: 28, percentage: 9.5 }
      ]
    }
  };

  const viewOptions = [
    { value: 'age', label: 'Age Groups', icon: 'Users' },
    { value: 'diagnosis', label: 'Diagnosis', icon: 'Stethoscope' },
    { value: 'admission', label: 'Admission Source', icon: 'ArrowRight' }
  ];

  const currentData = mockDemographicsData[selectedView];

  const getIntensityColor = (avgLOS) => {
    if (avgLOS <= 3) return 'bg-success-100 text-success-700';
    if (avgLOS <= 5) return 'bg-warning-100 text-warning-700';
    if (avgLOS <= 7) return 'bg-error-100 text-error-700';
    return 'bg-error-200 text-error-800';
  };

  const getBarWidth = (count, maxCount) => {
    return (count / maxCount) * 100;
  };

  const maxCount = Math.max(...currentData.data.map(item => item.count));
  const maxLOS = Math.max(...currentData.data.map(item => item.avgLOS));

  return (
    <div className="bg-surface border border-border rounded-clinical p-6 shadow-clinical">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-lg font-heading font-semibold text-text-primary">
            Patient Demographics Correlation Matrix
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            {currentData.title}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* View Selector */}
          <div className="flex items-center space-x-1">
            {viewOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedView(option.value)}
                className={`
                  flex items-center space-x-2 px-3 py-2 rounded-clinical text-sm font-medium
                  transition-colors duration-150 min-h-touch
                  ${selectedView === option.value
                    ? 'bg-primary text-white' :'bg-primary-50 text-text-primary hover:bg-primary-100'
                  }
                `}
              >
                <Icon name={option.icon} size={16} />
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            ))}
          </div>

          {/* Details Toggle */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border text-text-primary rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150"
          >
            <Icon name={showDetails ? "EyeOff" : "Eye"} size={16} />
            <span>{showDetails ? 'Hide' : 'Show'} Details</span>
          </button>
        </div>
      </div>

      {/* Heat Map Visualization */}
      <div className="space-y-4">
        {currentData.data.map((item, index) => (
          <div
            key={index}
            className="border border-border rounded-clinical p-4 hover:bg-primary-50 transition-colors duration-150"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="text-sm font-medium text-text-primary min-w-0 flex-1">
                  {item.category}
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getIntensityColor(item.avgLOS)}`}>
                  {item.avgLOS.toFixed(1)} days
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-sm font-semibold text-text-primary">
                  {item.count} patients
                </div>
                <div className="text-xs text-text-secondary">
                  {item.percentage}% of total
                </div>
              </div>
            </div>

            {/* Visual Bars */}
            <div className="space-y-2">
              {/* Patient Count Bar */}
              <div className="flex items-center space-x-3">
                <div className="text-xs text-text-secondary w-16">Volume:</div>
                <div className="flex-1 bg-background rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${getBarWidth(item.count, maxCount)}%` }}
                  />
                </div>
                <div className="text-xs text-text-secondary w-12 text-right">
                  {item.count}
                </div>
              </div>

              {/* Length of Stay Bar */}
              <div className="flex items-center space-x-3">
                <div className="text-xs text-text-secondary w-16">Avg LOS:</div>
                <div className="flex-1 bg-background rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      item.avgLOS <= 3 ? 'bg-success' :
                      item.avgLOS <= 5 ? 'bg-warning' :
                      item.avgLOS <= 7 ? 'bg-error' : 'bg-error'
                    }`}
                    style={{ width: `${(item.avgLOS / maxLOS) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-text-secondary w-12 text-right">
                  {item.avgLOS.toFixed(1)}d
                </div>
              </div>
            </div>

            {/* Detailed Breakdown */}
            {showDetails && (
              <div className="mt-4 pt-3 border-t border-border">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-xs text-text-secondary">Min LOS</div>
                    <div className="text-sm font-medium text-text-primary">
                      {Math.max(1, item.avgLOS - 1.5).toFixed(1)}d
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Max LOS</div>
                    <div className="text-sm font-medium text-text-primary">
                      {(item.avgLOS + 2.5).toFixed(1)}d
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Readmissions</div>
                    <div className="text-sm font-medium text-text-primary">
                      {Math.floor(item.count * 0.08)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-text-secondary">Efficiency</div>
                    <div className="text-sm font-medium text-text-primary">
                      {(100 - (item.avgLOS * 10)).toFixed(0)}%
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Statistics */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-text-primary">
              {currentData.data.reduce((sum, item) => sum + item.count, 0)}
            </div>
            <div className="text-sm text-text-secondary">Total Patients</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-text-primary">
              {(currentData.data.reduce((sum, item) => sum + item.avgLOS, 0) / currentData.data.length).toFixed(1)}d
            </div>
            <div className="text-sm text-text-secondary">Overall Avg LOS</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-success">
              {currentData.data.filter(item => item.avgLOS <= 4).length}
            </div>
            <div className="text-sm text-text-secondary">Efficient Categories</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-warning">
              {currentData.data.filter(item => item.avgLOS > 6).length}
            </div>
            <div className="text-sm text-text-secondary">Extended Stay</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-wrap items-center justify-center space-x-6 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-text-secondary">≤3 days (Optimal)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-text-secondary">4-5 days (Standard)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-text-secondary">6-7 days (Extended)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error-600 rounded-full"></div>
            <span className="text-text-secondary">&gt;7 days (Critical)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemographicsMatrix;