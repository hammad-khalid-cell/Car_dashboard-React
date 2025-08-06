import React from 'react';

const NoticeItem = ({ iconSrc, date, description, statusText, statusBgColor, timestamp }) => {
  return (
    <div className="flex items-start space-x-4">
      <div className="p-4 rounded-full shadow-md flex items-center justify-center flex-shrink-0">
        <img src={iconSrc} alt="Notice Icon" className="w-5 h-5" />
      </div>
      <div className="flex-1 max-w-sm">
        <p className="font-semibold text-[13px] text-gray-800 w-max">{date}</p>
        <p className="text-sm text-gray-600 mb-1">{description}</p>
        {statusText && (
          <p className={`text-xs text-white ${statusBgColor} font-medium px-3 py-1 rounded-lg w-max`}>
            {statusText}
          </p>
        )}
        {timestamp && !statusText && ( // Only show timestamp if no status text
          <p className="text-xs text-gray-800 bg-gray-200 px-3 py-1 rounded-lg w-max">
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
};

export default NoticeItem;
