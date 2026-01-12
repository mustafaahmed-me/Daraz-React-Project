import { useState } from 'react'
import { Navbar } from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import Banner from './Components/Banner'
import FlashSale from './Components/FlashSale'
import Categories from './Components/Categories'
import OnlyForYouProduct from './Components/OnlyForYouProduct'


function App() {

  return (
    <>
      <Navbar />
      <HeroSection />
      <Banner />
      <FlashSale />
      <Categories />
      <OnlyForYouProduct />
    </>
  )
}

export default App
