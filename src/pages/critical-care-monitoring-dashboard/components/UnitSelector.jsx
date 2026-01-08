import React from 'react';
import Icon from 'components/AppIcon';

const UnitSelector = ({ units, selectedUnit, onUnitChange }) => {
  return (
    <div className="bg-surface rounded-clinical shadow-clinical border border-border p-4">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="Building" size={20} className="text-primary" />
        <h3 className="font-heading font-semibold text-text-primary">ICU Unit</h3>
      </div>
      
      <select
        value={selectedUnit}
        onChange={(e) => onUnitChange(e.target.value)}
        className="w-full p-3 border border-border rounded-clinical bg-background text-text-primary font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary"
      >
        {units.map((unit) => (
          <option key={unit.id} value={unit.id}>
            {unit.name} ({unit.occupied}/{unit.beds} beds)
          </option>
        ))}
      </select>
      
      <div className="mt-3 text-sm text-text-secondary">
        <div className="flex justify-between">
          <span>Occupancy Rate:</span>
          <span className="font-medium">
            {Math.round((units.find(u => u.id === selectedUnit)?.occupied / units.find(u => u.id === selectedUnit)?.beds) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default UnitSelector;