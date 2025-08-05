import React from 'react';
import axios from 'axios'; // You imported axios, but it's not used in this component (safe to remove if unused)
import './App.css';
import { Route, Routes } from 'react-router-dom';

// Component imports
import Assets from "./pages/Assets";
import Bookings  from "./pages/Bookings";
import Dashboard from './pages/Dashboard';
import SellCars from './pages/SellCars';
import Calender from './pages/Calender';
import Messages from './pages/Messages';
import Services from './pages/Services';

function App() {
  return (
    <>
      <Header />
      <div>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/assets' element={<Assets />} />
          <Route path='/bookings' element={<Bookings />} />
          <Route path='/buycars' element={<Bookings />} />
          <Route path='/sellcars' element={<SellCars />} />
          <Route path='/calender' element={<Calender />} />
          <Route path='/messages' element={<Messages />} />
          <Route path='/services' element={<Services />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
