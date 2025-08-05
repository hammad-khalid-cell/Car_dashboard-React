import React from 'react'
import lightning from "../assets/dashboard/lightning.png";
import StatCard from '../components/dashboard/StatCard';
import pieChart from '../assets/dashboard/pieChart.png';
import doubleArrow from '../assets/dashboard/doubleArrow.png';
import range from '../assets/dashboard/range.png';



const Dashboard = () => {
  return (
     <div class="py-6 md:p-8">

          <div
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <StatCard 
             title = {"Energy"}
             iconSrc = {lightning}
              chartSrc= {pieChart} 
              bgColor ={"bg-purple-600"}
               
            />

             <StatCard 
             title = {"Range"}
             iconSrc = {doubleArrow}
              chartSrc= {range} 
              bgColor ={"bg-white"}
               
            />
             <StatCard 
             title = {"Energy"}
             iconSrc = {lightning}
              chartSrc= {pieChart} 
              bgColor ={"bg-purple-600"}
               
            />
            <div
              class="bg-white rounded-xl p-6 flex flex-col items-center shadow-lg"
            >

              <img
                class="w-10 h-10 mb-4"
                src="/images/dashboard/Frame 15.png"
                alt="Range Icon"
              />
              <h5 class="mb-4 text-2xl font-semibold text-gray-800">Range</h5>

              <img
                src="/images/dashboard/range.png"
                alt="Range Chart"
                class="w-32 h-32"
              />
            </div>


            <div
              class="bg-white rounded-xl p-6 flex flex-col items-center shadow-lg"
            >

              <img
                class="w-10 h-10 mb-4"
                src="/images/dashboard/Frame 17.png"
                alt="Brake Fluid Icon"
              />
              <p class="mb-4 text-2xl font-semibold text-gray-800">
                Brake Fluid
              </p>

              <img
                src="/images/dashboard/brake fluid.png"
                alt="Brake Fluid Chart"
                class="w-32 h-32"
              />
            </div>


            <div
              class="bg-white rounded-xl p-6 flex flex-col items-center shadow-lg"
            >

              <img
                class="w-10 h-10 mb-4"
                src="/images/dashboard/Frame 16.png"
                alt="Tire Wear Icon"
              />
              <h5 class="mb-4 text-2xl font-semibold text-gray-800">
                Tire Wear
              </h5>

              <img
                src="/images/dashboard/tire wear.png"
                alt="Tire Wear Chart"
                class="w-32 h-32"
              />
            </div>
          </div>


          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div class="bg-white rounded-xl p-6 shadow-lg">
              <p class="text-gray-700 text-xl font-bold mb-6">
                Miles <span class="font-normal">statistics</span>
              </p>

              <img
                src="/images/dashboard/miles statistics.png"
                alt="Miles Statistics"
                class="w-full h-auto rounded-lg"
              />
            </div>
            <div class="bg-white rounded-xl p-6 shadow-lg">
              <p class="text-gray-700 text-xl font-bold mb-6">
                Cars <span class="font-normal">statistics</span>
              </p>

              <img
                src="/images/dashboard/cars statistics.png"
                alt="Cars Statistics"
                class="w-full h-auto rounded-lg"
              />
            </div>
          </div>


         <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-6">

  <div
    class="bg-lime-100 px-6 rounded-xl shadow-lg flex flex-col justify-center items-start text-center"
  >
    <div class="flex justify-between items-center w-full mb-4">
      <div class="flex items-center text-gray-700 font-medium text-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 mr-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
          />
        </svg>
        <span class="font-bold text-lg">64% Recommend</span>
      </div>
    </div>
    <img
      src="images/dashboard/car (1).png"
      alt="Mini Cooper"
      class="w-full h-auto object-contain mb-4"
    />
    <p class="font-bold text-xl text-gray-800 mb-2 mt-5 text-start">Mini Cooper</p>
    <div
      class="flex justify-between items-center w-full text-gray-500 text-sm"
    >
      <div class="flex items-center space-x-4">
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
            />
          </svg>
          <span>132K</span>
        </div>
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
      </div>
      <span class="text-gray-600">$32/h</span>
    </div>
  </div>

  <div
    class="bg-blue-100 px-6 rounded-xl shadow-lg flex flex-col justify-center items-start text-center"
  >
    <div class="flex justify-between items-center w-full mb-4">
      <div class="flex items-center text-gray-700 font-medium text-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 mr-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
          />
        </svg>
        <span class="font-bold text-lg">74% Recommend</span>
      </div>
    </div>
    <img
      src="images/dashboard/car2.png"
      alt="Porsche 911 Carrera"
      class="w-full h-auto object-contain mb-4"
    />
    <p class="font-bold text-xl text-gray-800 mb-2 mt-5 text-start">
      Porsche 911 Carrera
    </p>
    <div
      class="flex justify-between items-center w-full text-gray-500 text-sm"
    >
      <div class="flex items-center space-x-4">
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
            />
          </svg>
          <span>130K</span>
        </div>
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <div class="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
      </div>
      <span class="text-gray-600">$28/h</span>
    </div>
  </div>

  <div
    class="bg-red-100 px-6 py-1 rounded-xl shadow-lg flex flex-col justify-center items-start text-center"
  >
    <div class="flex justify-between items-center w-full mb-4">
      <div class="flex items-center text-gray-700 font-medium text-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 mr-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
          />
        </svg>
        <span class="font-bold text-lg">74% Recommend</span>
      </div>
    </div>
    <img
      src="images/dashboard/car3.png"
      alt="Porsche 911 Carrera"
      class="w-full h-auto object-contain mb-4"
    />
    <p class="font-bold text-xl text-gray-800 mb-2 mt-1  text-start">
      Porsche 911 Carrera
    </p>
    <div
      class="flex justify-between items-center w-full text-gray-500 text-sm"
    >
      <div class="flex items-center space-x-4">
        <div class="flex items-center">
          
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 0020 13a8 8 0 00-8 8c-1.573 0-3.078-.367-4.414-1.015M2 13V9h.582m15.356-2A8.001 8.001 0 0022 11a8 8 0 00-8-8c-1.573 0-3.078.367-4.414 1.015"
            />
          </svg>
          <span>130K</span>
        </div>
        <div class="flex items-center">
          
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <div class="flex items-center">
          
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
      </div>
      <span class="text-gray-600">$28/h</span>
    </div>
  </div>
</div>

        </div>
    
  )
}

export default Dashboard