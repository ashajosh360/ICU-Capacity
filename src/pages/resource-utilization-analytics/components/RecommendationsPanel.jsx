import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const RecommendationsPanel = ({ recommendations }) => {
  const [selectedPriority, setSelectedPriority] = useState('all');

  const priorityFilters = [
    { id: 'all', label: 'All Priorities', count: recommendations.length },
    { id: 'high', label: 'High Priority', count: recommendations.filter(r => r.priority === 'high').length },
    { id: 'medium', label: 'Medium Priority', count: recommendations.filter(r => r.priority === 'medium').length },
    { id: 'low', label: 'Low Priority', count: recommendations.filter(r => r.priority === 'low').length }
  ];

  const filteredRecommendations = selectedPriority === 'all' 
    ? recommendations 
    : recommendations.filter(r => r.priority === selectedPriority);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error bg-error-50 border-error-100';
      case 'medium':
        return 'text-warning bg-warning-50 border-warning-100';
      case 'low':
        return 'text-success bg-success-50 border-success-100';
      default:
        return 'text-text-secondary bg-background border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return 'AlertTriangle';
      case 'medium':
        return 'Clock';
      case 'low':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Staffing':
        return 'Users';
      case 'Equipment':
        return 'Activity';
      case 'Capacity':
        return 'Bed';
      case 'Process':
        return 'Settings';
      default:
        return 'Lightbulb';
    }
  };

  return (
    <div className="bg-surface rounded-clinical border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
            Optimization Recommendations
          </h3>
          <p className="text-sm text-text-secondary">
            AI-powered insights for resource efficiency
          </p>
        </div>
        <Icon name="Lightbulb" size={20} className="text-warning" />
      </div>

      {/* Priority Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {priorityFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedPriority(filter.id)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-clinical text-sm font-medium
                transition-colors duration-150 border
                ${selectedPriority === filter.id
                  ? 'bg-primary text-white border-primary' :'bg-background text-text-secondary border-border hover:bg-primary-50'
                }
              `}
            >
              <span>{filter.label}</span>
              <span className={`
                px-2 py-0.5 rounded-full text-xs
                ${selectedPriority === filter.id
                  ? 'bg-white bg-opacity-20 text-white' :'bg-text-secondary bg-opacity-10 text-text-secondary'
                }
              `}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredRecommendations.map((recommendation) => (
          <div
            key={recommendation.id}
            className="border border-border rounded-clinical p-4 hover:shadow-clinical transition-shadow duration-150"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getCategoryIcon(recommendation.category)} 
                    size={16} 
                    className="text-primary" 
                  />
                  <span className="text-xs font-medium text-text-secondary">
                    {recommendation.category}
                  </span>
                </div>
              </div>
              
              <div className={`
                flex items-center space-x-1 px-2 py-1 rounded-full border text-xs font-medium
                ${getPriorityColor(recommendation.priority)}
              `}>
                <Icon 
                  name={getPriorityIcon(recommendation.priority)} 
                  size={12} 
                />
                <span className="capitalize">{recommendation.priority}</span>
              </div>
            </div>

            {/* Content */}
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-text-primary mb-2">
                {recommendation.title}
              </h4>
              <p className="text-xs text-text-secondary mb-3">
                {recommendation.description}
              </p>
            </div>

            {/* Impact and Action */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Expected Impact:</span>
                <span className="text-xs font-medium text-success">
                  {recommendation.impact}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Action Required:</span>
                <span className="text-xs font-medium text-text-primary">
                  {recommendation.action}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">Timeline:</span>
                <span className="text-xs font-medium text-primary">
                  {recommendation.timeline}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-4 pt-3 border-t border-border">
              <button className="w-full bg-primary-50 text-primary px-3 py-2 rounded-clinical text-xs font-medium hover:bg-primary-100 transition-colors duration-150">
                Implement Recommendation
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-success">$12.4K</div>
            <div className="text-xs text-text-secondary">Potential Monthly Savings</div>
          </div>
          <div>
            <div className="text-lg font-bold text-primary">15%</div>
            <div className="text-xs text-text-secondary">Efficiency Improvement</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationsPanel;