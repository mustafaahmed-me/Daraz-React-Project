import React from 'react'
import cateImg1 from '../assets/images/cate1.avif'
import cateImg2 from '../assets/images/cate2.avif'
import cateImg3 from '../assets/images/cate3.avif'
import cateImg4 from '../assets/images/cate4.avif'
import cateImg5 from '../assets/images/cate5.avif'
import cateImg6 from '../assets/images/cate6.avif'
import cateImg7 from '../assets/images/cate7.avif'
import cateImg8 from '../assets/images/cate8.avif'
import cateImg9 from '../assets/images/cate9.avif'
import cateImg10 from '../assets/images/cate10.avif'
import cateImg11 from '../assets/images/cate11.avif'
import cateImg12 from '../assets/images/cate12.avif'
import cateImg13 from '../assets/images/cate13.avif'
import cateImg14 from '../assets/images/cate14.avif'
import cateImg15 from '../assets/images/cate15.avif'
import cateImg16 from '../assets/images/cate16.avif'

const Categories = () => {

    const categories = [
        { title: "Face Mask & Packs", img: cateImg1 },
        { title: "3D Printers", img: cateImg2 },
        { title: "Pasta, Noodle & Pizza Tools", img: cateImg3 },
        { title: "Screen Protectors", img: cateImg4 },
        { title: "Casserole Pots", img: cateImg5 },
        { title: "Hoodies & Sweatshirts", img: cateImg6 },
        { title: "Toy Boxes & Organisers", img: cateImg7 },
        { title: "Dog & Cat Electric Clippers", img: cateImg8 },
        { title: "Dining Seats", img: cateImg9 },
        { title: "Microphones", img: cateImg10 },
        { title: "HeadBands", img: cateImg11 },
        { title: "Christening", img: cateImg12 },
        { title: "Leashes & Harnesses", img: cateImg13 },
        { title: "Donate to Educate", img: cateImg14 },
        { title: "Scooters", img: cateImg15 },
        { title: "Donate to Educate", img: cateImg16 },
    ];

  return (
    <div className='bg-[#f5f5f5] w-full flex justify-center items-center'>
        <div className='w-[85%] flex flex-col justify-center pb-5'>
            <p className='text-2xl pb-5'>Categories</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 bg-white">
                {categories.map((item, index) => (
                    <div
                        key={index}
                        className="border border-gray-300 p-3 flex flex-col items-center text-center hover:shadow-md transition"
                    >
                        <img
                            src={item.img}
                            alt={item.title}
                            className="h-28 lg:h-36 w-full object-fit mb-2"
                        />
                        <p className="text-sm font-medium">{item.title}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Categories