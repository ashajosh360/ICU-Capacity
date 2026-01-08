import React from 'react';
import Icon from 'components/AppIcon';

const FilterControls = ({
  selectedPeriod,
  setSelectedPeriod,
  selectedCostCenter,
  setSelectedCostCenter,
  selectedAcuity,
  setSelectedAcuity
}) => {
  const periods = [
    { id: 'current-month', label: 'Current Month', icon: 'Calendar' },
    { id: 'last-month', label: 'Last Month', icon: 'Calendar' },
    { id: 'quarter', label: 'This Quarter', icon: 'Calendar' },
    { id: 'year', label: 'This Year', icon: 'Calendar' },
    { id: 'custom', label: 'Custom Range', icon: 'CalendarRange' }
  ];

  const costCenters = [
    { id: 'all', label: 'All Departments', count: 4 },
    { id: 'icu-a', label: 'ICU-A', count: 14 },
    { id: 'icu-b', label: 'ICU-B', count: 12 },
    { id: 'ccu', label: 'CCU', count: 16 },
    { id: 'nicu', label: 'NICU', count: 18 }
  ];

  const acuityLevels = [
    { id: 'all', label: 'All Acuity Levels', count: 60 },
    { id: 'level-1', label: 'Level 1 (Stable)', count: 25 },
    { id: 'level-2', label: 'Level 2 (Moderate)', count: 20 },
    { id: 'level-3', label: 'Level 3 (High)', count: 12 },
    { id: 'level-4', label: 'Level 4 (Critical)', count: 3 }
  ];

  return (
    <div className="bg-surface rounded-clinical border border-border p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fiscal Period Selector */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            <Icon name="Calendar" size={16} className="inline mr-2" />
            Fiscal Period
          </label>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="w-full border border-border rounded-clinical px-4 py-2 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {periods.map((period) => (
              <option key={period.id} value={period.id}>
                {period.label}
              </option>
            ))}
          </select>
        </div>

        {/* Cost Center Filter */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            <Icon name="Building" size={16} className="inline mr-2" />
            Cost Center
          </label>
          <select
            value={selectedCostCenter}
            onChange={(e) => setSelectedCostCenter(e.target.value)}
            className="w-full border border-border rounded-clinical px-4 py-2 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {costCenters.map((center) => (
              <option key={center.id} value={center.id}>
                {center.label} ({center.count} beds)
              </option>
            ))}
          </select>
        </div>

        {/* Patient Acuity Filter */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            <Icon name="Activity" size={16} className="inline mr-2" />
            Patient Acuity
          </label>
          <select
            value={selectedAcuity}
            onChange={(e) => setSelectedAcuity(e.target.value)}
            className="w-full border border-border rounded-clinical px-4 py-2 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            {acuityLevels.map((level) => (
              <option key={level.id} value={level.id}>
                {level.label} ({level.count} patients)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Filter Buttons */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Quick Filters:</span>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-xs bg-primary-50 text-primary rounded-clinical hover:bg-primary-100 transition-colors duration-150">
                High Utilization
              </button>
              <button className="px-3 py-1 text-xs bg-warning-50 text-warning rounded-clinical hover:bg-warning-100 transition-colors duration-150">
                Cost Optimization
              </button>
              <button className="px-3 py-1 text-xs bg-success-50 text-success rounded-clinical hover:bg-success-100 transition-colors duration-150">
                Efficiency Leaders
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1 px-3 py-1 text-xs text-text-secondary hover:text-text-primary transition-colors duration-150">
              <Icon name="RotateCcw" size={14} />
              <span>Reset Filters</span>
            </button>
            <button className="flex items-center space-x-1 px-3 py-1 text-xs text-text-secondary hover:text-text-primary transition-colors duration-150">
              <Icon name="Save" size={14} />
              <span>Save View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;