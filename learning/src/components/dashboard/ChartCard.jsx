import React from 'react';

const ChartCard = ({ title, subtitle, chartSrc }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <p className="text-gray-700 text-xl font-bold mb-6">
        {title} <span className="font-normal">{subtitle}</span>
      </p>
      <img
        src={chartSrc}
        alt={`${title} Chart`}
        className="w-full h-auto rounded-lg"
      />
    </div>
  );
};

export default ChartCard;
