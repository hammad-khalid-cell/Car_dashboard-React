import React from 'react';
import CarStatsCard from '../components/assets/CarStatsCard'; // 
import ActivityChartCard from '../components/assets/ActivityChartCard'; // 
import NoticesCard from '../components/assets/NoticesCard'; // 
import SensorsCard from '../components/assets/SensorsCard'; // 
import ReminderTableCard from '../components/assets/ReminderTableCard'; // 
import car_top_view from "../assets/assets/car-top-view.png"
import activity from "../assets/assets/activity.png"



const Assets = () => {
  return (
      <div className="py-6">
      <p className="text-3xl font-bold ps-6 mb-6">Assets</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 m-4">
        
        

    

        <CarStatsCard
          fuelUsage="2903.89 Ltr"
          kmDriven="2903.89 Ltr" // Assuming this is also a KM value based on context
          totalCost="$3,00,290.00"
          topSpeed="$5.2K" // Assuming this is a speed value
          carImageSrc={car_top_view}
        />

        
        <ActivityChartCard
          chartImageSrc={activity}
        />

        
        <NoticesCard />

        
        <SensorsCard />

        
        <ReminderTableCard />
      </div>
    </div>
  )
}

export default Assets