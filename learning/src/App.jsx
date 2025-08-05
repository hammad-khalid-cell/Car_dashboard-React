import React, { useState } from 'react'
import axios from 'axios'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Contacts from "./pages/Contacts";
import Products from "./pages/Products"


function App() {
  

  return (
    <>
    <Header/>
    <div>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contacts' element={<Contacts/>}/>
        <Route path='/Products' element={<Products/>}/>
        
        
    </Routes>
    
    </div>  
    </>
  )
}

export default App
