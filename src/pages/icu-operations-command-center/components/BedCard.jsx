import React from 'react';
import Icon from 'components/AppIcon';

const BedCard = ({ bed, onClick }) => {
  const getStatusColor = () => {
    if (bed.status === 'available') {
      return 'bg-success border-success-500';
    }
    
    if (bed.status === 'occupied' && bed.patient) {
      switch (bed.patient.condition) {
        case 'critical':
          return 'bg-error border-error-500';
        case 'stable':
          return 'bg-success border-success-500';
        case 'improving':
          return 'bg-primary border-primary-500';
        default:
          return 'bg-border border-border';
      }
    }
    
    return 'bg-border border-border';
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'critical':
        return 'text-error';
      case 'stable':
        return 'text-success';
      case 'improving':
        return 'text-primary';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        relative w-full aspect-square rounded-clinical border-2 p-3 transition-all duration-150
        ${getStatusColor()}
        ${bed.status === 'occupied' ? 'hover:shadow-clinical-lg cursor-pointer' : 'cursor-default'}
        ${bed.status === 'occupied' ? 'text-white' : 'text-text-primary'}
        focus:outline-none focus:ring-2 focus:ring-primary-500
      `}
    >
      {/* Bed ID */}
      <div className="absolute top-2 left-2">
        <span className="text-xs font-medium">
          {bed.id}
        </span>
      </div>

      {/* Ventilator Indicator */}
      {bed.patient?.ventilator && (
        <div className="absolute top-2 right-2">
          <Icon 
            name="Wind" 
            size={14} 
            className={bed.status === 'occupied' ? 'text-white' : 'text-primary'}
          />
        </div>
      )}

      {/* Bed Content */}
      <div className="flex flex-col items-center justify-center h-full space-y-1">
        <Icon 
          name="Bed" 
          size={24} 
          className={bed.status === 'occupied' ? 'text-white' : 'text-text-secondary'}
        />
        
        {bed.status === 'occupied' && bed.patient ? (
          <div className="text-center">
            <div className="text-xs font-medium truncate w-full">
              {bed.patient.name}
            </div>
            <div className={`
              text-xs font-medium mt-1 px-1 py-0.5 rounded
              ${bed.patient.condition === 'critical' ? 'bg-white bg-opacity-20' : ''}
            `}>
              {bed.patient.condition}
            </div>
          </div>
        ) : (
          <div className="text-xs text-center">
            Available
          </div>
        )}
      </div>

      {/* Critical Condition Pulse */}
      {bed.patient?.condition === 'critical' && (
        <div className="absolute inset-0 rounded-clinical border-2 border-white animate-pulse opacity-50"></div>
      )}
    </button>
  );
};

export default BedCard;