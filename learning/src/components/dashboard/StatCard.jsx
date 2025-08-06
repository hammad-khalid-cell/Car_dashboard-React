import React from 'react';


const StatCard = ({ title, iconSrc, chartSrc, bgColor, textColor }) => {
  return (
    <div className={`${bgColor} rounded-xl p-6 flex flex-col items-center shadow-lg`}>
      <img
        className="w-10 h-10 mb-4"
        src={iconSrc}
        alt={`${title} Icon`}
      />
      <p className={`mb-4 text-2xl font-bold ${textColor}`}>{title}</p>
      <img
        src={chartSrc}
        alt={`${title} Chart`}
        className="w-32 h-32"
      />
       
    </div>
  );
};

export default StatCard;
