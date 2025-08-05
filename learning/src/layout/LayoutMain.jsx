import SideBar from '../components/SideBar'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

import React from 'react'

const LayoutMain = () => {
  return (
    <div className='flex min-h-screen bg-gray-100'>
        
        <SideBar/>
        <div className='w-full'>

        <Navbar/>
            <Outlet/>
        </div>
        
    </div>
  )
}


export default LayoutMain;