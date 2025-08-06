import React from 'react';
import SensorItem from './SensorItem'; // Adjust path as needed

const SensorsCard = () => {
  const sensors = [
    { id: "check1", label: "Asset - Fuel Consumed (10)", iconSrc: "/images/dashboard/buy.png" },
    { id: "check2", label: "Asset - Odometer (km)", iconSrc: "/images/dashboard/buy.png" },
    { id: "check3", label: "Asset - Runtime(km)", iconSrc: "/images/dashboard/buy.png" },
    { id: "check4", label: "Asset - Speed(hr)", iconSrc: "/images/dashboard/buy.png" },
    { id: "check5", label: "Asset - Temperature (degree)", iconSrc: "/images/dashboard/buy.png" },
  ];

  return (
    <div className="col-span-1 md:col-span-1 bg-white p-6 rounded-xl shadow-lg">
      <div className="w-full flex flex-col">
        <div className="flex flex-col sm:flex-row w-full justify-between items-start sm:items-center pb-4 border-b border-gray-200 mb-4">
          <p className="font-medium text-lg mb-2 sm:mb-0">Available Sensors</p>
          <div>
            <select
              className="px-3 py-2 rounded-lg bg-white text-gray-500 transition-colors duration-200 focus:outline-none focus:ring-1 appearance-none bg-no-repeat bg-right-center pr-8"
              style={{
                backgroundImage: 'url(\'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'black \' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\' class=\'feather feather-chevron-down\'><polyline points=\'6 9 12 15 18 9\'></polyline></svg>\')',
                backgroundSize: '1.2em',
                backgroundPositionX: 'calc(100% - 10px)',
                backgroundPositionY: 'calc(100% - 10px)',
              }}
              name=""
              id=""
            >
              <option>Assets</option>
              <option>1</option>
              <option>2</option>
            </select>
          </div>
        </div>

        {/* checkboxes */}
        <div className="space-y-4">
          {sensors.map(sensor => (
            <SensorItem
              key={sensor.id}
              id={sensor.id}
              label={sensor.label}
              iconSrc={sensor.iconSrc}
            />
          ))}
        </div>
        <button className="hover:bg-red-600 self-start px-6 py-2 rounded-lg mt-6 bg-red-500 font-bold text-base text-white shadow-md transition-colors duration-200">
          See All
        </button>
      </div>
    </div>
  );
};

export default SensorsCard;

