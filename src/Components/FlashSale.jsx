import React from 'react'
import flashImg1 from '../assets/images/flashSaleImg1.avif'
import flashImg2 from '../assets/images/flashSaleImg2.avif'
import flashImg3 from '../assets/images/flashSaleImg3.avif'
import flashImg4 from '../assets/images/flashSaleImg4.avif'
import flashImg5 from '../assets/images/flashSaleImg5.avif'
import flashImg6 from '../assets/images/flashSaleImg6.avif'


const FlashSale = () => {

    const flashSaleImgArr = [
        {
            img :flashImg1,
            description : 'Lifebuoy Shampoo Herbal - 650ML',
            currPrice : '998',
            prevPrice : '1,150',    
            discount : '-13%'
        },
        {
            img :flashImg2,
            description : 'Dawlance Refrigerator 9173 WB',
            currPrice : '72,916',
            prevPrice : '83,400',    
            discount : '-13%'
        },
        {
            img :flashImg3,
            description : 'KENWOOD Inverter  AC 1.5 Ton | Model  KEL-1870S-e Luxury Pro',
            currPrice : '175,022',
            prevPrice : '220,999',    
            discount : '-21%'
        },
        {
            img :flashImg4,
            description : 'Silicone Shampoo Brush Clean The Scalp Thoroughly Scalp Massage',
            currPrice : '159',
            prevPrice : '499',    
            discount : '-68%'
        },
        {
            img :flashImg5,
            description : 'Airpods Air Pro 3rd Gen TWS .BLUETOOTH handfree',
            currPrice : '740',
            prevPrice : '4000',    
            discount : '-82%'
        },
        {
            img :flashImg6,
            description : 'Brooke Bond Supreme Tea - 430g - Save Rs. 50',
            currPrice : '738',
            prevPrice : '850',    
            discount : '-13%'
        },
    ];
    

  return (
    <div className='bg-[#f5f5f5] w-full flex justify-center items-center py-5'>
        <div className='w-[85%] flex flex-col justify-center pb-5 '>
            <p className='text-2xl pb-5'>FlashSale</p>
            <div className='bg-white mt-2 rounded-sm'>
                <div className='flex justify-between items-center p-3.5 border-b border-gray-300'>
                    <p className='text-[#f85606] font-medium'>On Sale Now</p>
                    <button className='text-[#f85606] font-semibold border border-[#f85606] p-2'>SHOP ALL PRODUCTS</button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {flashSaleImgArr.map((item, idx) => (
                    <div
                    key={idx}
                    className="bg-white p-3 rounded-lg cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-100"
                    >
                    <img
                        src={item.img}
                        alt={item.description}
                        className="w-full h-40 object-fit mb-2"
                    />

                    <p className="text-sm line-clamp-2">
                        {item.description}
                    </p>

                    <div className="mt-2">
                        <span className="text-red-600 font-semibold block">
                        Rs. {item.currPrice}
                        </span>

                        <span className="text-gray-400 line-through ml-2 text-sm">
                        Rs. {item.prevPrice}
                        </span>
                        <span className="text-green-600 text-sm ml-2">
                            {item.discount}
                        </span>

                    </div>

                    </div>
                ))}
                </div>

            </div>
        </div>
    </div>
  )
}

export default FlashSale