import React from 'react';

const CarRecommendationCard = ({ bgColor, recommendation, carName, carImageSrc, mileage, gearIcon, lightningIcon, price }) => {
  return (
    <div className={`${bgColor} px-6 rounded-xl shadow-lg flex flex-col justify-center items-start text-center`}>
      <div className="flex justify-between items-center w-full mb-4">
        <div className="flex items-center text-gray-700 font-medium text-sm">
          {/* Refresh icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
            />
          </svg>
          <span className="font-bold text-lg">{recommendation}</span>
        </div>
      </div>
      <img
        src={carImageSrc}
        alt={carName}
        className="w-full h-auto object-contain mb-4"
      />
      <p className="font-bold text-xl text-gray-800 mb-2 mt-5 text-start">{carName}</p>
      <div className="flex justify-between items-center w-full text-gray-500 text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            {/* Refresh icon for mileage */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
              />
            </svg>
            <span>{mileage}</span>
          </div>
          <div className="flex items-center">
            {/* Gear icon (passed as prop if needed, or static if always the same) */}
            {gearIcon || (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            )}
          </div>
          <div className="flex items-center">
            {/* Lightning bolt icon (passed as prop if needed, or static if always the same) */}
            {lightningIcon || (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            )}
          </div>
        </div>
        <span className="text-gray-600">{price}</span>
      </div>
    </div>
  );
};

export default CarRecommendationCard;
