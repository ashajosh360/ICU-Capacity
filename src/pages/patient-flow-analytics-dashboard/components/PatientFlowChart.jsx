import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from 'components/AppIcon';

const PatientFlowChart = ({ data, dateRange, department, comparisonMode }) => {
  const [chartType, setChartType] = useState('line');
  const [selectedMetric, setSelectedMetric] = useState('flow');

  // Mock extended data for different time periods
  const mockExtendedData = [
    { date: '2024-01-01', admissions: 12, discharges: 8, netFlow: 4, avgLOS: 4.2 },
    { date: '2024-01-02', admissions: 15, discharges: 11, netFlow: 4, avgLOS: 4.1 },
    { date: '2024-01-03', admissions: 9, discharges: 13, netFlow: -4, avgLOS: 4.3 },
    { date: '2024-01-04', admissions: 18, discharges: 10, netFlow: 8, avgLOS: 4.0 },
    { date: '2024-01-05', admissions: 14, discharges: 16, netFlow: -2, avgLOS: 3.9 },
    { date: '2024-01-06', admissions: 11, discharges: 12, netFlow: -1, avgLOS: 4.2 },
    { date: '2024-01-07', admissions: 16, discharges: 9, netFlow: 7, avgLOS: 4.4 },
    { date: '2024-01-08', admissions: 13, discharges: 14, netFlow: -1, avgLOS: 4.1 },
    { date: '2024-01-09', admissions: 17, discharges: 12, netFlow: 5, avgLOS: 4.0 },
    { date: '2024-01-10', admissions: 10, discharges: 15, netFlow: -5, avgLOS: 4.3 },
    { date: '2024-01-11', admissions: 19, discharges: 8, netFlow: 11, avgLOS: 3.8 },
    { date: '2024-01-12', admissions: 12, discharges: 17, netFlow: -5, avgLOS: 4.2 },
    { date: '2024-01-13', admissions: 14, discharges: 11, netFlow: 3, avgLOS: 4.1 },
    { date: '2024-01-14', admissions: 16, discharges: 13, netFlow: 3, avgLOS: 4.0 }
  ];

  const chartOptions = [
    { value: 'line', label: 'Line Chart', icon: 'TrendingUp' },
    { value: 'bar', label: 'Bar Chart', icon: 'BarChart3' }
  ];

  const metricOptions = [
    { value: 'flow', label: 'Patient Flow', description: 'Admissions vs Discharges' },
    { value: 'net', label: 'Net Flow', description: 'Net patient movement' },
    { value: 'los', label: 'Length of Stay', description: 'Average LOS trends' }
  ];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border rounded-clinical p-3 shadow-clinical-lg">
          <p className="text-sm font-medium text-text-primary mb-2">
            {formatDate(label)}
          </p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-text-secondary">{entry.dataKey}:</span>
              <span className="font-medium text-text-primary">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const chartData = mockExtendedData;

    if (selectedMetric === 'flow') {
      if (chartType === 'line') {
        return (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="admissions" 
              stroke="#2563EB" 
              strokeWidth={2}
              dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
              name="Admissions"
            />
            <Line 
              type="monotone" 
              dataKey="discharges" 
              stroke="#059669" 
              strokeWidth={2}
              dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
              name="Discharges"
            />
          </LineChart>
        );
      } else {
        return (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              stroke="#64748B"
              fontSize={12}
            />
            <YAxis stroke="#64748B" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="admissions" fill="#2563EB" name="Admissions" />
            <Bar dataKey="discharges" fill="#059669" name="Discharges" />
          </BarChart>
        );
      }
    } else if (selectedMetric === 'net') {
      return (
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
            stroke="#64748B"
            fontSize={12}
          />
          <YAxis stroke="#64748B" fontSize={12} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar 
            dataKey="netFlow" 
            fill="#2563EB" 
            name="Net Flow"
          />
        </BarChart>
      );
    } else {
      return (
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
            stroke="#64748B"
            fontSize={12}
          />
          <YAxis stroke="#64748B" fontSize={12} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="avgLOS" 
            stroke="#D97706" 
            strokeWidth={2}
            dot={{ fill: '#D97706', strokeWidth: 2, r: 4 }}
            name="Avg Length of Stay"
          />
        </LineChart>
      );
    }
  };

  return (
    <div className="bg-surface border border-border rounded-clinical p-6 shadow-clinical">
      {/* Chart Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <div>
          <h2 className="text-lg font-heading font-semibold text-text-primary">
            Patient Flow Trends
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            {metricOptions.find(m => m.value === selectedMetric)?.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Metric Selector */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-text-primary">Metric:</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-2 border border-border rounded-clinical text-sm bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {metricOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Chart Type Selector */}
          <div className="flex items-center space-x-1">
            {chartOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setChartType(option.value)}
                className={`
                  flex items-center space-x-2 px-3 py-2 rounded-clinical text-sm font-medium
                  transition-colors duration-150 min-h-touch
                  ${chartType === option.value
                    ? 'bg-primary text-white' :'bg-primary-50 text-text-primary hover:bg-primary-100'
                  }
                `}
              >
                <Icon name={option.icon} size={16} />
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Chart Insights */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-sm text-text-secondary">Peak Admissions</div>
            <div className="text-lg font-semibold text-text-primary">19 patients</div>
            <div className="text-xs text-text-secondary">Jan 11, 2024</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-text-secondary">Peak Discharges</div>
            <div className="text-lg font-semibold text-text-primary">17 patients</div>
            <div className="text-xs text-text-secondary">Jan 12, 2024</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-text-secondary">Avg Daily Flow</div>
            <div className="text-lg font-semibold text-text-primary">+2.1 net</div>
            <div className="text-xs text-text-secondary">14-day average</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientFlowChart;