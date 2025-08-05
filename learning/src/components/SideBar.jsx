import React from 'react'
import  mainLogo    from "../assets/dashboard/mainLogo.png";
import dashboardicon   from "../assets/dashboard/dashboardicon.png";
import car from "../assets/dashboard/car.png"
import assets from "../assets/dashboard/assestslogo.png"
import sell from "../assets/dashboard/sell.png"
import services from "../assets/dashboard/services.png"
import buy from "../assets/dashboard/buy.png"
import calender from "../assets/dashboard/calender.png"
import message from "../assets/dashboard/message.png"
import line from "../assets/dashboard/line.png"
import logout from "../assets/dashboard/logout.png"


const SideBar = () => {
  return (
    <>
     <div
        id="sidebar"
        className="sidebar w-[210px] h-[1124px] z-20 px-6 py-8 flex flex-col justify-between bg-white fixed md:relative rounded-r-xl"
      >

        <div className="w-[149px]">
          <div
            className="flex items-center gap-x-3 mb-8 pb-6 border-b border-gray-200"
          >

            <img
              src={mainLogo}
              alt="Logo"
              className="w-10 h-10 rounded-full"
            />
            <h1 className="font-bold text-3xl text-gray-800">Motiv.</h1>
          </div>

          <ul className="space-y-8">
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href="dashboard.html"
              >

                <img
                  src={dashboardicon}
                  alt="Dashboard Icon"
                />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Dashboard</span
                >
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href="assets.html"
              >

                <img
                  src={assets}
                  alt="Assets Icon"
                />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Assets</span
                >
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href="booking.html"
              >

                <img src={car} alt="Booking Icon" />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Booking</span
                >
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href=""
              >

                <img src={sell} />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Sell Cars</span
                >
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href="buyCars.html"
              >

                <img src={buy}alt="Buy Cars Icon" />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Buy Cars</span
                >
              </a>
            </li>
            <li>
              <a
                className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                href="services.html"
              >

                <img src={services} alt="Services Icon" />
                <span className="text-zinc-600 text-[14px] font-medium"
                  >Services</span
                >
              </a>
            </li>
            <li>
              <a className="flex items-center gap-x-3" href="calendar.html"
                ><img src={calender} alt="" /><span
                  className="text-zinc-600 text-[14px] font-medium"
                  >Calender</span
                ></a
              >
            </li>
            <li>
              <a className="flex items-center gap-x-3" href="message.html"
                ><img src={message} alt="" /><span
                  className="text-zinc-600 text-[14px] font-medium"
                  >Messages</span
                ></a
              >
            </li>
          </ul>
        </div>

        <ul className="space-y-2 w-[149px]">
          <li>
            <a
              className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 p-3 rounded-lg transition-colors duration-200"
              href="settings.html"
            >

              <img
                src={line}
                alt="Settings Icon"
                className="w-5 h-5"
              />
              <span className="text-sm font-medium">Settings</span>
            </a>
          </li>
          <li>
            <a
              className="flex items-center gap-x-3 text-gray-600 hover:text-purple-700 hover:bg-purple-50 p-3 rounded-lg transition-colors duration-200"
              href="logout.html"
            >
              
              <img
                src={logout}
                alt="Logout Icon"
                className="w-5 h-5"
              />
              <span className="text-sm font-medium">Logout</span>
            </a>
          </li>
        </ul>
      </div>
      </>
  )
}

export default SideBar    