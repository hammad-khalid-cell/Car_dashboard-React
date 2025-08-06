import React from 'react';

const ActivityChartCard = ({ chartImageSrc }) => {
  return (
    <div className="col-span-1 md:col-span-2 bg-white p-4 rounded-xl flex justify-center items-center shadow-lg">
      <img
        src={chartImageSrc}
        alt="Activity Chart"
        className="w-full h-auto object-contain"
      />
    </div>
  );
};

export default ActivityChartCard;
