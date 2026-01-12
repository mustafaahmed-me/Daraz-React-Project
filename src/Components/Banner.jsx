import React from 'react'
import BannerImg from '../assets/images/banner.webp'
const Banner = () => {
  return (
    <div className='w-full flex justify-center bg-[#f5f5f5]'>
        <img className='h-36 hidden md:block md:w-[85%] rounded-2xl my-6' src={BannerImg} alt="BannerImg" />
    </div>
  )
}

export default Banner