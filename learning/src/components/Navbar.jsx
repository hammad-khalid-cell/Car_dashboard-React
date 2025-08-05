import React from 'react'
import bell from "../assets/dashboard/bell.png"
import user from "../assets/dashboard/user.png"

const Navbar = () => {
  return (
      <nav
          className="flex flex-col md:flex-row justify-between items-center mb-6 bg-white py-3 px-2"
        >
          <div className="w-full md:w-auto mb-4 md:mb-0">
            <form className="w-full max-w-md">
              <div className="relative">
                <div
                  className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none"
                >
                  <svg
                    className="w-4 h-4 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                  </svg>
                </div>
                <input
                  type="search"
                  id="default-search"
                  className="block w-full p-3 px-10 text-sm text-gray-900 border border-gray-100 rounded-lg bg-gray-100 focus:outline-none focus:border-purple-300 focus:ring-1 focus:ring-purple-300 shadow-sm"
                  placeholder="Search..."
                  required
                />
              </div>
            </form>
          </div>
          <div className="flex space-x-4 items-center">
            
            <img
              src={bell}
              className="h-6 w-6 text-gray-400 cursor-pointer"
              alt="Notification"
            />
            
            <img
              src={user}
              className="h-10 w-10 rounded-full shadow-md cursor-pointer"
              alt="User"
            />
          </div>
        </nav>

  )
}

export default Navbar