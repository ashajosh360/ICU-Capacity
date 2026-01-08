import React from 'react';

const VitalChart = ({ data, label, color, height = 40 }) => {
  if (!data || data.length === 0) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = ((max - value) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative">
      <div className="text-xs text-text-secondary mb-1">{label}</div>
      <svg width="100%" height={height} className="border border-border rounded">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
          vectorEffect="non-scaling-stroke"
        />
        {data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = ((max - value) / range) * 100;
          return (
            <circle
              key={index}
              cx={`${x}%`}
              cy={`${y}%`}
              r="2"
              fill={color}
            />
          );
        })}
      </svg>
    </div>
  );
};

export default VitalChart;