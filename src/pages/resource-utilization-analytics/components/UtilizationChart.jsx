import React, { useState } from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from 'components/AppIcon';

const UtilizationChart = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [chartType, setChartType] = useState('combined');

  const metrics = [
    { id: 'all', label: 'All Metrics', icon: 'BarChart3' },
    { id: 'bedOccupancy', label: 'Bed Occupancy', icon: 'Bed' },
    { id: 'staffAllocation', label: 'Staff Allocation', icon: 'Users' },
    { id: 'equipment', label: 'Equipment Usage', icon: 'Activity' }
  ];

  const chartTypes = [
    { id: 'combined', label: 'Combined View', icon: 'BarChart3' },
    { id: 'trend', label: 'Trend Lines', icon: 'TrendingUp' },
    { id: 'comparison', label: 'Side by Side', icon: 'BarChart2' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border rounded-clinical p-4 shadow-clinical-lg">
          <p className="text-sm font-medium text-text-primary mb-2">
            {new Date(label).toLocaleDateString()}
          </p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 mb-1">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-text-secondary">{entry.name}:</span>
              <span className="text-sm font-medium text-text-primary">
                {entry.value}{entry.name === 'Staff Allocation' ? ' nurses' : '%'}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'trend':
        return (
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="bedOccupancy" 
              stroke="#2563EB" 
              strokeWidth={3}
              name="Bed Occupancy"
              dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="staffAllocation" 
              stroke="#059669" 
              strokeWidth={3}
              name="Staff Allocation"
              dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="equipment" 
              stroke="#DC2626" 
              strokeWidth={3}
              name="Equipment Usage"
              dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
            />
          </ComposedChart>
        );
      
      case 'comparison':
        return (
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="bedOccupancy" fill="#2563EB" name="Bed Occupancy" />
            <Bar dataKey="equipment" fill="#DC2626" name="Equipment Usage" />
          </ComposedChart>
        );
      
      default:
        return (
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              stroke="#64748B"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString([], { month: 'short', day: 'numeric' })}
            />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="bedOccupancy" fill="#2563EB" name="Bed Occupancy" />
            <Bar dataKey="equipment" fill="#DC2626" name="Equipment Usage" />
            <Line 
              type="monotone" 
              dataKey="staffAllocation" 
              stroke="#059669" 
              strokeWidth={3}
              name="Staff Allocation"
              dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
            />
          </ComposedChart>
        );
    }
  };

  return (
    <div className="bg-surface rounded-clinical border border-border p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-2">
            Resource Utilization Trends
          </h3>
          <p className="text-sm text-text-secondary">
            Bed occupancy, staff allocation, and equipment usage patterns
          </p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          {/* Metric Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">View:</span>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="text-sm border border-border rounded-clinical px-3 py-1 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {metrics.map((metric) => (
                <option key={metric.id} value={metric.id}>
                  {metric.label}
                </option>
              ))}
            </select>
          </div>

          {/* Chart Type Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Type:</span>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="text-sm border border-border rounded-clinical px-3 py-1 bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {chartTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Chart Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-background rounded-clinical p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-text-primary">Peak Efficiency</span>
          </div>
          <p className="text-xs text-text-secondary">
            Highest utilization achieved on Jan 4th with 91% bed occupancy
          </p>
        </div>
        
        <div className="bg-background rounded-clinical p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <span className="text-sm font-medium text-text-primary">Optimization Opportunity</span>
          </div>
          <p className="text-xs text-text-secondary">
            Staff allocation can be optimized during low occupancy periods
          </p>
        </div>
        
        <div className="bg-background rounded-clinical p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-medium text-text-primary">Target Achievement</span>
          </div>
          <p className="text-xs text-text-secondary">
            Equipment utilization consistently above 90% benchmark
          </p>
        </div>
      </div>
    </div>
  );
};

export default UtilizationChart;