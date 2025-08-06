import React from 'react';
import lightning from "../assets/dashboard/lightning.png";
import pieChart from "../assets/dashboard/pieChart.png";
import doubleArrow from "../assets/dashboard/doubleArrow.png";
import range from "../assets/dashboard/range.png";

import frame16 from "../assets/dashboard/Frame 16.png";
import frame17 from "../assets/dashboard/Frame 17.png";
import brakeFluid from "../assets/dashboard/brake fluid.png";
import tireWear from "../assets/dashboard/tire wear.png";
import milesStats from "../assets/dashboard/miles statistics.png";
import carsStats from "../assets/dashboard/cars statistics.png";
import car1 from "../assets/dashboard/car (1).png";
import car2 from "../assets/dashboard/car2.png";
import car3 from "../assets/dashboard/car3.png";

import StatCard from '../components/dashboard/StatCard';

const Dashboard = () => {
  return (
    <div className="py-6 md:p-8">
      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title={"Energy"}
          iconSrc={lightning}
          chartSrc={pieChart}
          bgColor={"bg-purple-600"}
          textColor={'text-white'}
        />

        <StatCard
          title={"Range"}
          iconSrc={doubleArrow}
          chartSrc={range}
          bgColor={"bg-white"}
          textColor={'text-gray-800'}
        />


        <StatCard
          title={"Break fluid"}
          iconSrc={frame17}
          chartSrc={brakeFluid}
          bgColor={"bg-white"}
          textColor={'text-gray-800'}
        />
        
        <StatCard
          title={"Tire wear"}
          iconSrc={frame16}
          chartSrc={tireWear}
          bgColor={"bg-white"}
          textColor={'text-gray-800'}
        />

        
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <p className="text-gray-700 text-xl font-bold mb-6">
            Miles <span className="font-normal">statistics</span>
          </p>
          <img src={milesStats} alt="Miles Statistics" className="w-full h-auto rounded-lg" />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <p className="text-gray-700 text-xl font-bold mb-6">
            Cars <span className="font-normal">statistics</span>
          </p>
          <img src={carsStats} alt="Cars Statistics" className="w-full h-auto rounded-lg" />
        </div>
      </div>

      {/* Cars Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-6">
        {/* Car 1 */}
        <div className="bg-lime-100 px-6 rounded-xl shadow-lg flex flex-col justify-center items-start text-center">
          <div className="flex justify-between items-center w-full mb-4">
            <div className="flex items-center text-gray-700 font-medium text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015" />
              </svg>
              <span className="font-bold text-lg">64% Recommend</span>
            </div>
          </div>
          <img src={car1} alt="Mini Cooper" className="w-full h-auto object-contain mb-4" />
          <p className="font-bold text-xl text-gray-800 mb-2 mt-5 text-start">Mini Cooper</p>
          <div className="flex justify-between items-center w-full text-gray-500 text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">132K</div>
              <div className="flex items-center"></div>
              <div className="flex items-center"></div>
            </div>
            <span className="text-gray-600">$32/h</span>
          </div>
        </div>

        {/* Car 2 */}
        <div className="bg-blue-100 px-6 rounded-xl shadow-lg flex flex-col justify-center items-start text-center">
          <div className="flex justify-between items-center w-full mb-4">
            <div className="flex items-center text-gray-700 font-medium text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015" />
              </svg>
              <span className="font-bold text-lg">74% Recommend</span>
            </div>
          </div>
          <img src={car2} alt="Porsche 911 Carrera" className="w-full h-auto object-contain mb-4" />
          <p className="font-bold text-xl text-gray-800 mb-2 mt-5 text-start">Porsche 911 Carrera</p>
          <div className="flex justify-between items-center w-full text-gray-500 text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">130K</div>
              <div className="flex items-center"></div>
              <div className="flex items-center"></div>
            </div>
            <span className="text-gray-600">$28/h</span>
          </div>
        </div>

        {/* Car 3 */}
        <div className="bg-red-100 px-6 py-1 rounded-xl shadow-lg flex flex-col justify-center items-start text-center">
          <div className="flex justify-between items-center w-full mb-4">
            <div className="flex items-center text-gray-700 font-medium text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015" />
              </svg>
              <span className="font-bold text-lg">74% Recommend</span>
            </div>
          </div>
          <img src={car3} alt="Porsche 911 Carrera" className="w-full h-auto object-contain mb-4" />
          <p className="font-bold text-xl text-gray-800 mb-2 mt-1 text-start">Porsche 911 Carrera</p>
          <div className="flex justify-between items-center w-full text-gray-500 text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">130K</div>
              <div className="flex items-center"></div>
              <div className="flex items-center"></div>
            </div>
            <span className="text-gray-600">$28/h</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
