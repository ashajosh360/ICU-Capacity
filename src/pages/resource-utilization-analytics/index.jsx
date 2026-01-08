import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import KPICard from './components/KPICard';
import UtilizationChart from './components/UtilizationChart';
import RecommendationsPanel from './components/RecommendationsPanel';
import SurgeCapacityPlanning from './components/SurgeCapacityPlanning';
import FilterControls from './components/FilterControls';

const ResourceUtilizationAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current-month');
  const [selectedCostCenter, setSelectedCostCenter] = useState('all');
  const [selectedAcuity, setSelectedAcuity] = useState('all');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock KPI data
  const kpiData = [
    {
      id: 'bed-utilization',
      title: 'Bed Utilization Efficiency',
      value: 87.3,
      unit: '%',
      trend: 2.4,
      benchmark: 85.0,
      status: 'above-target',
      icon: 'Bed',
      description: 'Current bed occupancy vs capacity'
    },
    {
      id: 'staff-ratio',
      title: 'Staff-to-Patient Ratio',
      value: 1.8,
      unit: ':1',
      trend: -0.2,
      benchmark: 2.0,
      status: 'below-target',
      icon: 'Users',
      description: 'Nurses per patient in ICU'
    },
    {
      id: 'equipment-utilization',
      title: 'Equipment Utilization',
      value: 92.1,
      unit: '%',
      trend: 1.8,
      benchmark: 90.0,
      status: 'above-target',
      icon: 'Activity',
      description: 'Ventilators and monitoring equipment'
    },
    {
      id: 'cost-per-patient',
      title: 'Cost per Patient Day',
      value: 3247,
      unit: '$',
      trend: -156,
      benchmark: 3400,
      status: 'above-target',
      icon: 'DollarSign',
      description: 'Daily operational cost efficiency'
    }
  ];

  // Mock chart data
  const utilizationData = [
    { date: '2024-01-01', bedOccupancy: 85, staffAllocation: 24, equipment: 90 },
    { date: '2024-01-02', bedOccupancy: 88, staffAllocation: 26, equipment: 92 },
    { date: '2024-01-03', bedOccupancy: 82, staffAllocation: 23, equipment: 88 },
    { date: '2024-01-04', bedOccupancy: 91, staffAllocation: 28, equipment: 95 },
    { date: '2024-01-05', bedOccupancy: 87, staffAllocation: 25, equipment: 91 },
    { date: '2024-01-06', bedOccupancy: 89, staffAllocation: 27, equipment: 93 },
    { date: '2024-01-07', bedOccupancy: 86, staffAllocation: 24, equipment: 89 }
  ];

  // Mock recommendations data
  const recommendations = [
    {
      id: 1,
      priority: 'high',
      category: 'Staffing',
      title: 'Optimize Night Shift Coverage',
      description: 'Reduce staff allocation during 2-6 AM when patient acuity is typically lower',
      impact: 'Cost savings: $2,400/month',
      action: 'Implement flexible staffing model',
      timeline: '2 weeks'
    },
    {
      id: 2,
      priority: 'medium',
      category: 'Equipment',
      title: 'Redistribute Ventilators',
      description: 'Move 2 ventilators from ICU-B to ICU-A based on utilization patterns',
      impact: 'Efficiency gain: 8%',
      action: 'Equipment reallocation',
      timeline: '3 days'
    },
    {
      id: 3,
      priority: 'medium',
      category: 'Capacity',
      title: 'Surge Bed Preparation',
      description: 'Prepare 4 additional beds for anticipated flu season surge',
      impact: 'Capacity increase: 20%',
      action: 'Infrastructure setup',
      timeline: '1 week'
    },
    {
      id: 4,
      priority: 'low',
      category: 'Process',
      title: 'Discharge Process Optimization',
      description: 'Streamline morning discharge procedures to improve bed turnover',
      impact: 'Turnover time: -45 minutes',
      action: 'Process redesign',
      timeline: '4 weeks'
    }
  ];

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleExportReport = () => {
    // Mock export functionality
    console.log('Exporting resource utilization report...');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
                Resource Utilization Analytics
              </h1>
              <p className="text-text-secondary">
                Strategic insights for optimal ICU resource allocation and capacity planning
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center space-x-2 text-text-secondary">
                <Icon name="Clock" size={16} />
                <span className="text-sm">
                  Last updated: {lastUpdated.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
              
              <button
                onClick={handleExportReport}
                className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-clinical hover:bg-primary-700 transition-colors duration-150"
              >
                <Icon name="Download" size={16} />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Filter Controls */}
          <FilterControls
            selectedPeriod={selectedPeriod}
            setSelectedPeriod={setSelectedPeriod}
            selectedCostCenter={selectedCostCenter}
            setSelectedCostCenter={setSelectedCostCenter}
            selectedAcuity={selectedAcuity}
            setSelectedAcuity={setSelectedAcuity}
          />
        </div>

        {/* KPI Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi) => (
            <KPICard key={kpi.id} data={kpi} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-8">
          {/* Utilization Chart - 9 columns */}
          <div className="xl:col-span-9">
            <UtilizationChart data={utilizationData} />
          </div>

          {/* Recommendations Panel - 3 columns */}
          <div className="xl:col-span-3">
            <RecommendationsPanel recommendations={recommendations} />
          </div>
        </div>

        {/* Surge Capacity Planning */}
        <div className="mb-8">
          <SurgeCapacityPlanning />
        </div>

        {/* Additional Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cost Analysis */}
          <div className="bg-surface rounded-clinical border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-heading font-semibold text-text-primary">
                Cost Analysis by Department
              </h3>
              <Icon name="TrendingDown" size={20} className="text-success" />
            </div>
            
            <div className="space-y-4">
              {[
                { dept: 'ICU-A', cost: 45200, change: -2.3, patients: 14 },
                { dept: 'ICU-B', cost: 38900, change: 1.8, patients: 12 },
                { dept: 'CCU', cost: 52100, change: -0.9, patients: 16 },
                { dept: 'NICU', cost: 41800, change: -1.2, patients: 18 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-background rounded-clinical">
                  <div>
                    <div className="font-medium text-text-primary">{item.dept}</div>
                    <div className="text-sm text-text-secondary">{item.patients} patients</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-text-primary">
                      ${item.cost.toLocaleString()}
                    </div>
                    <div className={`text-sm flex items-center ${
                      item.change < 0 ? 'text-success' : 'text-error'
                    }`}>
                      <Icon 
                        name={item.change < 0 ? 'TrendingDown' : 'TrendingUp'} 
                        size={14} 
                        className="mr-1" 
                      />
                      {Math.abs(item.change)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resource Efficiency Metrics */}
          <div className="bg-surface rounded-clinical border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-heading font-semibold text-text-primary">
                Resource Efficiency Metrics
              </h3>
              <Icon name="BarChart3" size={20} className="text-primary" />
            </div>
            
            <div className="space-y-6">
              {[
                { metric: 'Bed Turnover Rate', value: '2.3', unit: 'days', target: '2.0', status: 'warning' },
                { metric: 'Equipment Downtime', value: '4.2', unit: '%', target: '5.0', status: 'success' },
                { metric: 'Staff Overtime', value: '12.8', unit: '%', target: '10.0', status: 'warning' },
                { metric: 'Supply Utilization', value: '94.1', unit: '%', target: '90.0', status: 'success' }
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">{item.metric}</span>
                    <span className="text-sm text-text-secondary">Target: {item.target}{item.unit}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-background rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          item.status === 'success' ? 'bg-success' : 'bg-warning'
                        }`}
                        style={{ 
                          width: `${Math.min(parseFloat(item.value) / parseFloat(item.target) * 100, 100)}%` 
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-text-primary">
                      {item.value}{item.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceUtilizationAnalytics;