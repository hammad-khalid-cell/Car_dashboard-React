import React from "react";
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

import StatCard from "../components/dashboard/StatCard";
import ChartCard from "../components/dashboard/ChartCard";
import CarRecommendationCard from "../components/dashboard/RecommendationCard";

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
          textColor={"text-white"}
        />

        <StatCard
          title={"Range"}
          iconSrc={doubleArrow}
          chartSrc={range}
          bgColor={"bg-white"}
          textColor={"text-gray-800"}
        />

        <StatCard
          title={"Break fluid"}
          iconSrc={frame17}
          chartSrc={brakeFluid}
          bgColor={"bg-white"}
          textColor={"text-gray-800"}
        />

        <StatCard
          title={"Tire wear"}
          iconSrc={frame16}
          chartSrc={tireWear}
          bgColor={"bg-white"}
          textColor={"text-gray-800"}
        />
      </div>
      {/* Statistics Section */}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <ChartCard
          title={"Miles"}
          subtitle={"statistics"}
          chartSrc={milesStats}
          buttoncolor={'bg-blue-600'}
          text = {'256 Miles'}
          />
        <ChartCard
          title={"Cars"}
          subtitle={"statistics"}
          chartSrc={carsStats}
          buttoncolor={'bg-orange-600'}
          text = {'20 February 2022'}
       />
      </div>

      {/* Cars Section */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 px-6">
        <CarRecommendationCard
          bgColor="bg-lime-100"
          recommendation="64%"
          carName="Mini Cooper"
          carImageSrc={car1}
          mileage="132K"
          price="$32/h"
        />

        <CarRecommendationCard
          bgColor="bg-blue-100"
          recommendation="74%"
          carName="Porsche 911 Carrera"
          carImageSrc={car2}
          mileage="130K"
          price="$28/h"
        />

        <CarRecommendationCard
          bgColor="bg-red-100"
          recommendation="74%"
          carName="Porsche 911 Carrera"
          carImageSrc={car3}
          mileage="130K"
          price="$28/h"
        />
      </div>
    </div>
  );
};

export default Dashboard;
