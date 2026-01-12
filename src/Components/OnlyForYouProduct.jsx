import React from 'react'
import Product1 from '../assets/images/product1.avif'
import Product2 from '../assets/images/product2.avif'
import Product3 from '../assets/images/product3.avif'
import Product4 from '../assets/images/product4.avif'
import Product5 from '../assets/images/product5.avif'
import Product6 from '../assets/images/product6.avif'
import Product7 from '../assets/images/product7.avif'
import Product8 from '../assets/images/product8.avif'
import Product9 from '../assets/images/product9.avif'
import Product10 from '../assets/images/product10.avif'
import Product11 from '../assets/images/product11.avif'
import Product12 from '../assets/images/product12.avif'
import Product13 from '../assets/images/product13.avif'
import Product14 from '../assets/images/product14.avif'
import Product15 from '../assets/images/product15.avif'
import Product16 from '../assets/images/product16.avif'
import Product17 from '../assets/images/product17.avif'
import Product18 from '../assets/images/product18.avif'
import Product19 from '../assets/images/product19.avif'
import Product20 from '../assets/images/product20.avif'
import Product21 from '../assets/images/product21.avif'
import Product22 from '../assets/images/product22.avif'
import Product23 from '../assets/images/product23.avif'
import Product24 from '../assets/images/product24.avif'

const products = [
  {
    id: 1,
    title: "Girls (7–14) & Women (S–XL) Soft Cotton Jersey",
    price: "Rs.799",
    discount: "-60%",
    image: Product1,
    rating: 4.5,
    reviews: 1120,
  },
  {
    id: 2,
    title: "New Black Ninja Balaclava Zipper Hoodies For Men ",
    price: "Rs.809",
    discount: "-55%",
    image: Product2,
    rating: 4.2,
    reviews: 839,
  },
  {
    id: 3,
    title: "2 in 1 Electric Hair Straightener Curler Heating Styling Comb",
    price: "Rs.1,549",
    discount: "-22%",
    image: Product3,
    rating: 4.7,
    reviews: 1210,
  },
  {
    id: 4,
    title: "Nestle Cerelac 3 Fruits",
    price: "Rs.375",
    oldPrice: "Rs.450",
    discount: "-17%",
    image: Product4,
    rating: 4.3,
    reviews: 64,
  },
  {
    id: 5,
    title: "Original new Wireless Magnetic Wireless Earbuds Bluetooth handfree",
    price: "Rs.800",
    discount: "-59%",
    image: Product5,
    rating: 4.0,
    reviews: 450,
  },
  {
    id: 6,
    title: "Gray jacket for men",
    price: "Rs.1100",
    discount: "-50%",
    image: Product6,
    rating: 4.6,
    reviews: 132,
  },
  {
    id: 7,
    title: "Kids Educational Toy Set",
    price: "Rs.899",
    discount: "-31%",
    image: Product7,
    rating: 4.1,
    reviews: 58,
  },
  {
    id: 8,
    title: "Organic Green Tea Pack",
    price: "Rs.999",
    discount: "-26%",
    image: Product8,
    rating: 4.8,
    reviews: 190,
  },
  {
    id: 9,
    title: "Baby Feeding Bottle BPA Free",
    price: "Rs.699",
    discount: "-26%",
    image: Product9,
    rating: 4.4,
    reviews: 77,
  },
  {
    id: 10,
    title: "Daily Multivitamin Tablets",
    price: "Rs.1,199",
    discount: "-29%",
    image: Product10,
    rating: 4.6,
    reviews: 140,
  },
  {
    id: 11,
    title: "Chocolate Breakfast Cereal",
    price: "Rs.749",
    discount: "-24%",
    image: Product11,
    rating: 4.3,
    reviews: 92,
  },
  {
    id: 12,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product12,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 13,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product13,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 14,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product14,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 15,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product15,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 16,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product16,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 17,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-31%",
    image: Product17,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 18,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-53%",
    image: Product18,
    rating: 4.5,
    reviews: 1103,
  },
  {
    id: 19,
    title: "Baby Skin Care Lotion",
    price: "Rs.511",
    discount: "-33%",
    image: Product19,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 20,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product20,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 21,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    oldPrice: "Rs.899",
    discount: "-33%",
    image: Product21,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 22,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product22,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 22,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    discount: "-33%",
    image: Product24,
    rating: 4.5,
    reviews: 110,
  },
  {
    id: 22,
    title: "Baby Skin Care Lotion",
    price: "Rs.599",
    oldPrice: "Rs.899",
    discount: "-33%",
    image: Product23,
    rating: 4.5,
    reviews: 110,
  },
];

const OnlyForYouProduct = () => {


  return (
    <div className='bg-[#f5f5f5] w-full flex justify-center items-center'>
        <div className='w-[85%] flex flex-col justify-center pb-5'>
            <p className='text-2xl pb-5'>Only For You</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {products.map((item) => (
                    <div
                    key={item.id}
                    className="bg-white hover:shadow-lg transition cursor-pointer"
                    >
                    <div className="p-2">
                        <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-40 object-contain"
                        />
                    </div>

                    <div className="p-4">
                        <p className="text-xs text-gray-800 line-clamp-2">
                            {item.title}
                        </p>

                        <p className="text-orange-500 font-semibold mt-1 text-sm">
                            {item.price}
                        </p>

                        <div className="flex items-center gap-1 text-[11px] text-gray-500">
                            <span className="line-through">{item.oldPrice}</span>
                            <span>{item.discount}</span>
                        </div>

                        <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-600">
                            <span className="text-yellow-500">⭐ {item.rating}</span>
                            <span>({item.reviews})</span>
                        </div>
                    </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default OnlyForYouProduct