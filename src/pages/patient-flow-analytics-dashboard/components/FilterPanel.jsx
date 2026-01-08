import React, { useState } from 'react';
import Icon from 'components/AppIcon';

const FilterPanel = ({
  dateRange,
  selectedDepartment,
  comparisonMode,
  departments,
  bookmarkedFilters,
  onDateRangeChange,
  onDepartmentChange,
  onComparisonToggle,
  onLoadBookmark
}) => {
  const [showBookmarks, setShowBookmarks] = useState(false);

  const dateRangeOptions = [
    { value: '1d', label: 'Today', icon: 'Calendar' },
    { value: '7d', label: '7 Days', icon: 'Calendar' },
    { value: '30d', label: '30 Days', icon: 'Calendar' },
    { value: '90d', label: '3 Months', icon: 'Calendar' },
    { value: '1y', label: '1 Year', icon: 'Calendar' }
  ];

  return (
    <div className="bg-surface border-b border-border px-6 py-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Date Range Picker */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="text-sm font-medium text-text-primary">Time Period:</label>
          <div className="flex items-center space-x-2">
            {dateRangeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onDateRangeChange(option.value)}
                className={`
                  flex items-center space-x-2 px-3 py-2 rounded-clinical text-sm font-medium
                  transition-colors duration-150 min-h-touch
                  ${dateRange === option.value
                    ? 'bg-primary text-white' :'bg-primary-50 text-text-primary hover:bg-primary-100'
                  }
                `}
              >
                <Icon name={option.icon} size={14} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Department Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="text-sm font-medium text-text-primary">Department:</label>
          <select
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="px-3 py-2 border border-border rounded-clinical text-sm bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary-500 min-h-touch"
          >
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name} ({dept.count})
              </option>
            ))}
          </select>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          {/* Comparison Mode Toggle */}
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-text-primary">Compare:</label>
            <button
              onClick={onComparisonToggle}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-150
                ${comparisonMode ? 'bg-primary' : 'bg-border'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-150
                  ${comparisonMode ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {/* Bookmarks */}
          <div className="relative">
            <button
              onClick={() => setShowBookmarks(!showBookmarks)}
              className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border text-text-primary rounded-clinical text-sm font-medium hover:bg-primary-50 transition-colors duration-150 min-h-touch"
            >
              <Icon name="Bookmark" size={16} />
              <span>Saved ({bookmarkedFilters.length})</span>
              <Icon name={showBookmarks ? "ChevronUp" : "ChevronDown"} size={14} />
            </button>

            {/* Bookmarks Dropdown */}
            {showBookmarks && bookmarkedFilters.length > 0 && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-surface border border-border rounded-clinical shadow-clinical-lg z-10">
                <div className="p-2 space-y-1">
                  {bookmarkedFilters.map((bookmark) => (
                    <button
                      key={bookmark.id}
                      onClick={() => {
                        onLoadBookmark(bookmark);
                        setShowBookmarks(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-clinical hover:bg-primary-50 transition-colors duration-150"
                    >
                      <div className="text-sm font-medium text-text-primary">
                        {bookmark.name}
                      </div>
                      <div className="text-xs text-text-secondary">
                        Saved {bookmark.createdAt.toLocaleDateString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;