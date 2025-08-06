import React from 'react';
import CarStatsCard from '../components/assets/CarStatsCard'; // Adjust path as needed
import ActivityChartCard from '../components/assets/ActivityChartCard'; // Adjust path as needed
import NoticesCard from '../components/assets/NoticesCard'; // Adjust path as needed
import SensorsCard from '../components/assets/SensorsCard'; // Adjust path as needed
import ReminderTableCard from '../components/assets/ReminderTableCard'; // Adjust path as needed



const Assets = () => {
  return (
      <div className="py-6">
      <p className="text-3xl font-bold ps-6 mb-6">Assets</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 m-4">
        {/* Car Stats Card */}
        

    

        <CarStatsCard
          fuelUsage="2903.89 Ltr"
          kmDriven="2903.89 Ltr" // Assuming this is also a KM value based on context
          totalCost="$3,00,290.00"
          topSpeed="$5.2K" // Assuming this is a speed value
          carImageSrc="/images/assets/car-top-view.png"
        />

        {/* Activity Chart Card */}
        <ActivityChartCard
          chartImageSrc="/images/assets/activity.png"
        />

        {/* Notices Card */}
        <NoticesCard />

        {/* Sensors Card */}
        <SensorsCard />

        {/* Reminder Table Card */}
        <ReminderTableCard />
      </div>
    </div>
  )
}

export default Assets