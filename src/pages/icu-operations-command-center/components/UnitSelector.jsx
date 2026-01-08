import React from 'react';
import Icon from 'components/AppIcon';

const UnitSelector = ({ selectedUnit, onUnitChange, units }) => {
  return (
    <div className="flex items-center space-x-3">
      <label className="text-sm font-medium text-text-secondary">
        ICU Unit:
      </label>
      <div className="relative">
        <select
          value={selectedUnit}
          onChange={(e) => onUnitChange(e.target.value)}
          className="appearance-none bg-surface border border-border rounded-clinical px-4 py-2 pr-10 text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <Icon name="ChevronDown" size={16} className="text-text-secondary" />
        </div>
      </div>
    </div>
  );
};

export default UnitSelector;