import React, { useState } from 'react'
import LogoImg from '../assets/images/logo.png'
import Login from '../Components/Login'
import Signup from '../Components/Signup'

// Icons import from React-icons
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartSimpleLight } from "react-icons/pi";

export const Navbar = () => {
    const [showLogin, setShowLogin] = useState(false)
    const [showSignup, setShowSignup] = useState(false)

  return (
    <div className='bg-[#f85606] fixed w-full z-10'>
        {/* Navigation Sec */}
        <nav className='hidden md:block'>
            <ul className='flex items-end justify-end mr-[5%] gap-10 pt-1 scale-y-110 text-white text-[12px] md:mr-[10%] lg:text-[12px]'>
                <li className='hover:cursor-pointer active:scale-95'>SAVE MORE ON APP</li>
                <li className='hover:cursor-pointer active:scale-95'>SELL ON DARAZ</li>
                <li className='hover:cursor-pointer active:scale-95'>HELP AND SUPPORT</li>
                <li className='hover:cursor-pointer active:scale-95' onClick={() => setShowLogin(true)}>LOGIN</li>
                <li className='hover:cursor-pointer active:scale-95' onClick={() => setShowSignup(true)}>SIGNUP</li>
                <li className='hover:cursor-pointer active:scale-95'>زبان تبدیل کری</li>
            </ul>
        </nav>

        {/* Searching Sec */}
        <div className='w-full py-5 md:py-5 md:pb-8 md:flex items-center'>
            {/* Login aur Signup modals yahan render honge */}
            {showLogin && <Login onClose={() => setShowLogin(false)} onSwitchToSignup={() => {setShowLogin(false); setShowSignup(true)}} />}
            {showSignup && <Signup onClose={() => setShowSignup(false)} onSwitchToLogin={() => {setShowSignup(false); setShowLogin(true)}} />}
            
            <div className='w-full md:w-[23%] lg:w-[20%] pl-10 md:pl-0 flex justify-between items-center md:justify-end'>
                <img className='h-10 w-31.75' src={LogoImg} alt="" />
                <button className='md:hidden bg-white px-5 py-1 rounded-full mr-14 font-medium active:scale-95' onClick={() => setShowLogin(true)}>Login</button>
            </div>
            <div className='md:ml-10 lg:ml-15 md:w-[60%] lg:w-[48%] pt-3 md:pt-0 flex gap-8 justify-center items-center md:justify-start'>
                <label className='w-[80%] flex items-center bg-white md:w-full px-3 rounded-full md:rounded-sm p-2.5'>
                    <CiSearch className='text-3xl text-gray-600 md:hidden'/>
                    <input className='w-full outline-none pl-2' type="text" placeholder='Search in Daraz'/>
                    <button className='bg-[#f85606] text-white px-3 rounded-full p-1 active:scale-95 md:hidden'>Search</button>
                    <CiSearch className='text-3xl text-[#f85606] hidden md:block'/>
                </label>
                <PiShoppingCartSimpleLight className='text-[40px] text-white active:scale-95 hover:cursor-pointer hidden md:block'/>
            </div>
        </div>
    </div>
  )
}