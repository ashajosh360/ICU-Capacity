import React, { useState, useEffect } from 'react';
import Icon from 'components/AppIcon';
import MetricsStrip from './components/MetricsStrip';
import PatientFlowChart from './components/PatientFlowChart';
import DischargePrediction from './components/DischargePrediction';
import DemographicsMatrix from './components/DemographicsMatrix';
import FilterPanel from './components/FilterPanel';

const PatientFlowAnalyticsDashboard = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [comparisonMode, setComparisonMode] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [bookmarkedFilters, setBookmarkedFilters] = useState([]);
  const [isExporting, setIsExporting] = useState(false);

  // Mock data for patient flow analytics
  const mockPatientFlowData = [
    { date: '2024-01-01', admissions: 12, discharges: 8, department: 'ICU', avgLOS: 4.2 },
    { date: '2024-01-02', admissions: 15, discharges: 11, department: 'ICU', avgLOS: 4.1 },
    { date: '2024-01-03', admissions: 9, discharges: 13, department: 'ICU', avgLOS: 4.3 },
    { date: '2024-01-04', admissions: 18, discharges: 10, department: 'ICU', avgLOS: 4.0 },
    { date: '2024-01-05', admissions: 14, discharges: 16, department: 'ICU', avgLOS: 3.9 },
    { date: '2024-01-06', admissions: 11, discharges: 12, department: 'ICU', avgLOS: 4.2 },
    { date: '2024-01-07', admissions: 16, discharges: 9, department: 'ICU', avgLOS: 4.4 }
  ];

  const mockDepartments = [
    { id: 'all', name: 'All Departments', count: 156 },
    { id: 'icu', name: 'ICU', count: 45 },
    { id: 'emergency', name: 'Emergency', count: 67 },
    { id: 'surgery', name: 'Surgery', count: 34 },
    { id: 'cardiology', name: 'Cardiology', count: 10 }
  ];

  const mockMetrics = {
    dailyAdmissions: { current: 14, previous: 12, change: 16.7 },
    dailyDischarges: { current: 11, previous: 13, change: -15.4 },
    avgLengthOfStay: { current: 4.2, previous: 4.5, change: -6.7 },
    bedTurnoverRate: { current: 85.3, previous: 82.1, change: 3.9 }
  };

  useEffect(() => {
    // Simulate real-time data updates every 15 minutes
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 900000); // 15 minutes

    return () => clearInterval(interval);
  }, []);

  const handleDateRangeChange = (range) => {
    setDateRange(range);
  };

  const handleDepartmentChange = (department) => {
    setSelectedDepartment(department);
  };

  const handleComparisonToggle = () => {
    setComparisonMode(!comparisonMode);
  };

  const handleBookmarkFilter = () => {
    const filterConfig = {
      id: Date.now(),
      name: `${selectedDepartment} - ${dateRange}`,
      dateRange,
      department: selectedDepartment,
      comparisonMode,
      createdAt: new Date()
    };
    setBookmarkedFilters([...bookmarkedFilters, filterConfig]);
  };

  const handleExport = async (type) => {
    setIsExporting(true);
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
    }, 2000);
  };

  const handleLoadBookmark = (bookmark) => {
    setDateRange(bookmark.dateRange);
    setSelectedDepartment(bookmark.department);
    setComparisonMode(bookmark.comparisonMode);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-surface border-b border-border px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-2xl font-heading font-bold text-text-primary">
              Patient Flow Analytics Dashboard
            </h1>
            <p className="text-text-secondary mt-1">
              Comprehensive patient movement and capacity planning insights
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Last Updated */}
            <div className="flex items-center space-x-2 text-text-secondary">
              <Icon name="Clock" size={16} />
              <span className="text-sm">
                Updated {lastUpdated.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>

            {/* Export Options */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleExport('pdf')}
                disabled={isExporting}
                className="flex items-center space-x-2 px-3 py-2 bg-primary text-white rounded-clinical text-sm font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors duration-150"
              >
                <Icon name={isExporting ? "Loader2" : "Download"} size={16} className={isExporting ? "animate-spin" : ""} />
                <span>Export</span>
              </button>
              
              <button
                onClick={handleBookmarkFilter}
                className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border text-text-primary rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150"
              >
                <Icon name="Bookmark" size={16} />
                <span>Save Filter</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      <FilterPanel
        dateRange={dateRange}
        selectedDepartment={selectedDepartment}
        comparisonMode={comparisonMode}
        departments={mockDepartments}
        bookmarkedFilters={bookmarkedFilters}
        onDateRangeChange={handleDateRangeChange}
        onDepartmentChange={handleDepartmentChange}
        onComparisonToggle={handleComparisonToggle}
        onLoadBookmark={handleLoadBookmark}
      />

      {/* Main Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Metrics Strip */}
        <MetricsStrip metrics={mockMetrics} comparisonMode={comparisonMode} />

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Patient Flow Chart - 8 columns on desktop */}
          <div className="xl:col-span-8">
            <PatientFlowChart 
              data={mockPatientFlowData}
              dateRange={dateRange}
              department={selectedDepartment}
              comparisonMode={comparisonMode}
            />
          </div>

          {/* Discharge Prediction Panel - 4 columns on desktop */}
          <div className="xl:col-span-4">
            <DischargePrediction department={selectedDepartment} />
          </div>
        </div>

        {/* Demographics Matrix - Full Width */}
        <DemographicsMatrix 
          dateRange={dateRange}
          department={selectedDepartment}
        />
      </div>
    </div>
  );
};

export default PatientFlowAnalyticsDashboard;