import React from 'react';

const CarStatsCard = ({ fuelUsage, kmDriven, totalCost, topSpeed, carImageSrc }) => {
  return (
    <div className="lg:row-span-3 col-span-1 flex justify-center items-stretch">
      <div className="w-full h-[674px] bg-gradient-to-b from-blue-500 to-blue-400 rounded-xl text-white font-sans relative shadow-lg p-6 flex flex-col justify-between">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-y-4 py-4">
          {/* Top Left: Fuel Usage */}
          <div className="pr-4 border-r border-blue-400">
            <p className="text-blue-200">Fuel Usage</p>
            <p className="font-bold text-white text-xl">{fuelUsage}</p>
          </div>

          {/* Top Right: KM Driven */}
          <div className="pl-6">
            <p className="text-blue-200">KM Driven</p>
            <p className="font-bold text-white text-xl">{kmDriven}</p>
          </div>

          {/* Bottom Left: Total Cost */}
          <div className="pr-4 border-r border-blue-400">
            <p className="text-blue-200">Total Cost</p>
            <p className="font-bold text-white text-xl">{totalCost}</p>
          </div>

          {/* Bottom Right: Top Speed */}
          <div className="pl-6">
            <p className="text-blue-200">Top Speed</p>
            <p className="font-bold text-white text-xl">{topSpeed}</p>
          </div>
        </div>

        <div className="flex justify-center flex-grow items-center pt-8">
          <img
            src={carImageSrc}
            alt="Car Top View"
            className="w-full h-auto max-w-[316px] max-h-[615px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default CarStatsCard;
