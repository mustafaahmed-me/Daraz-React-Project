import React from 'react'
import { useState, useEffect } from 'react'
import img1 from '../assets/images/img1.avif'
import img2 from '../assets/images/img2.avif'
import img3 from '../assets/images/img3.avif'
import img4 from '../assets/images/img4.avif'
import img5 from '../assets/images/img5.avif'
import img6 from '../assets/images/img6.avif'
import img7 from '../assets/images/img7.avif'
import img8 from '../assets/images/img8.avif'
import img9 from '../assets/images/img9.avif'
import img10 from '../assets/images/img10.avif'
import img11 from '../assets/images/img11.avif'
import img12 from '../assets/images/img12.avif'
import img13 from '../assets/images/img13.avif'
import img14 from '../assets/images/img14.avif'
import img15 from '../assets/images/img15.avif'
import scanImg from '../assets/images/scan-img.png'

import { MdOutlineNavigateNext } from "react-icons/md";
import { GrPrevious } from "react-icons/gr";

const HeroSection = () => {

    const images = [
        img1,img2,img3,
        img4,img5,img6,
        img7,img8,img9,
        img10,img11,img12,
        img13,img14,img15
    ]

    const [currentIndex, setCurrentIndex] = useState(0);
    const [hover, setHover] = useState(false);

    // Auto slide every 2 seconds
    useEffect(() => {
        if (hover) return; // hover par slider ruk jaega

        const interval = setInterval(() => {
            setCurrentIndex(prev =>
                prev === images.length - 1 ? 0 : prev + 1
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [hover]);


    const prevSlide = () => setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
    const nextSlide = () => setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));


  return (
    <div className='bg-[#f5f5f5] w-full pt-30.75'>
        <div className="w-full md:w-[85%] h-[30vh] md:h-[53vh]  mx-auto  flex justify-center gap-2 overflow-hidden"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}>

            {/* Main Slider */}
            <div className="w-full lg:w-[80%] relative">
                <img
                    src={images[currentIndex]}
                    alt={`Slide ${currentIndex + 1}`}
                    className="w-full h-full  object-fill transition-all duration-500"
                />

                {/* Prev / Next Buttons (show on hover) */}
                {hover && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white bg-opacity-50 p-3 rounded-full hover:bg-opacity-70 cursor-pointer"
                        >
                            <GrPrevious  size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white bg-opacity-50 p-3 rounded-full hover:bg-opacity-70 cursor-pointer"
                        >
                            <MdOutlineNavigateNext size={24} />
                        </button>
                    </>
                )}


                {/* Small Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 flex-wrap justify-center max-w-full">
                    {images.map((_, idx) => (
                        <button
                            key={idx}
                            className={`w-1 h-1 md:w-3 md:h-3 rounded-full ${currentIndex === idx ? "bg-white" : "bg-gray-300"}`}
                            onClick={() => setCurrentIndex(idx)}
                        ></button>
                    ))}
                </div>
            </div>

            {/* Right Side Image */}
            <div className="w-[20%] mt-1.5 hidden lg:block">
                <img
                    src={scanImg}
                    alt="Scan Banner"
                    className="w-full h-full object-fill rounded-lg "
                />
            </div>
        </div>

    </div>
  )
}

export default HeroSection