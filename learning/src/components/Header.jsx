import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    
  return (
    <div className='flex py-3 px-8 bg-gray-800 text-gray-200 justify-between items-center'>
        <p className='text-2xl'>  
        Header
        </p>
        <div className='flex gap-10'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contacts'>Contact</Link>
            <Link to='/products'>Products</Link>

            </div>
        </div>
  )
}

export default Header