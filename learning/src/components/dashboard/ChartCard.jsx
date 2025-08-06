import React from 'react';
import DateToggle from './DateToggle';

const ChartCard = ({ title, subtitle, chartSrc, buttoncolor ,text}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <p className="text-gray-700 text-xl font-bold mb-6">
        {title} <span className="font-normal">{subtitle}</span>
      </p>
      <DateToggle 
      buttoncolor={buttoncolor}
      text = {text}
      
      />
      <img
        src={chartSrc}
        alt={`${title} Chart`}
        className="w-full h-auto rounded-lg"
      />
    </div>
  );
};

export default ChartCard;
