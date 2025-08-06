

import React from 'react';

const SensorItem = ({ id, label, iconSrc }) => {
  return (
    <div className="flex justify-between items-center">
      <label htmlFor={id} className="flex items-center cursor-pointer">
        <input
          type="checkbox"
          id={id}
          className="peer accent-[#D43B3B] w-4 h-4 rounded"
        />
        <span className="ml-2 text-sm text-gray-600 font-medium peer-checked:text-[#D43B3B]">
          {label}
        </span>
      </label>
      <img src={iconSrc} alt="icon" className="w-5 h-5" />
    </div>
  );
};

export default SensorItem;
