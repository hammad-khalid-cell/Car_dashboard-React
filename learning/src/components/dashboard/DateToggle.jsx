import React, { useState } from 'react';

const DateToggle = ({ buttoncolor, text }) => {
  const [activeView, setActiveView] = useState('day');

  return (
    <div className="flex items-center justify-between py-4 h-[20px] pb-8 ">
      {/* Date Display */}
      <p className="text-gray-700 text-xl font-semibold">{text}</p>

      {/* Toggle Buttons */}
      <div className="flex bg-gray-200 rounded-full">
        <button
          className={`px-4 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
            activeView === 'day' ? `${buttoncolor} text-white` : 'text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveView('day')}
        >
          Day
        </button>
        <button
          className={`px-4 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
            activeView === 'week' ? `${buttoncolor} text-white` : 'text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveView('week')}
        >
          Week
        </button>
        <button
          className={`px-4 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
            activeView === 'month' ? `${buttoncolor} text-white` : 'text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveView('month')}
        >
          Month
        </button>
      </div>
    </div>
  );
};

export default DateToggle;
