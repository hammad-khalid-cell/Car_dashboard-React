import SideBar from '../components/SideBar'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

import React from 'react'

const LayoutMain = () => {
  return (
    <div className='flex'>
        
        <SideBar/>
        <div>
        <Navbar/>
        </div>
        <div>
            <Outlet/>
        </div>
        
    </div>
  )
}


export default LayoutMain;