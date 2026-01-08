import React, { useState } from 'react';
import Icon from 'components/AppIcon';
import BedCard from './BedCard';
import PatientModal from './PatientModal';

const BedManagementGrid = ({ beds, unit }) => {
  const [selectedBed, setSelectedBed] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showPatientModal, setShowPatientModal] = useState(false);

  const filteredBeds = beds.filter(bed => {
    if (filterStatus === 'all') return true;
    return bed.status === filterStatus;
  });

  const handleBedClick = (bed) => {
    setSelectedBed(bed);
    if (bed.patient) {
      setShowPatientModal(true);
    }
  };

  const getStatusCounts = () => {
    const counts = beds.reduce((acc, bed) => {
      acc[bed.status] = (acc[bed.status] || 0) + 1;
      return acc;
    }, {});
    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="bg-surface rounded-clinical shadow-clinical p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-heading font-semibold text-text-primary">
            Bed Management - {unit}
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            Click on occupied beds for patient details
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span className="text-text-secondary">Occupied ({statusCounts.occupied || 0})</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-text-secondary">Available ({statusCounts.available || 0})</span>
            </div>
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-border rounded-clinical text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Beds</option>
            <option value="occupied">Occupied</option>
            <option value="available">Available</option>
          </select>
        </div>
      </div>

      {/* Bed Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredBeds.map((bed) => (
          <BedCard
            key={bed.id}
            bed={bed}
            onClick={() => handleBedClick(bed)}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-primary-50 rounded-clinical">
        <h4 className="text-sm font-medium text-text-primary mb-3">
          Bed Status Legend
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-error rounded border"></div>
            <span className="text-text-secondary">Occupied - Patient admitted</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-success rounded border"></div>
            <span className="text-text-secondary">Available - Ready for admission</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Wind" size={16} className="text-primary" />
            <span className="text-text-secondary">Ventilator in use</span>
          </div>
        </div>
      </div>

      {/* Patient Details Modal */}
      {showPatientModal && selectedBed && (
        <PatientModal
          bed={selectedBed}
          onClose={() => {
            setShowPatientModal(false);
            setSelectedBed(null);
          }}
        />
      )}
    </div>
  );
};

export default BedManagementGrid;