import React from 'react'
import HeroSection from '../component/HeroSection'
import BestSeller from '../component/BestSeller'
import LatestProducts from '../component/LatestProducts.jsx'
import CommentSection from '../component/CommentSection.jsx'


const Home = () => {
  return (
    <div className='bg-gray-50'>
      <HeroSection />
      <BestSeller />
      <LatestProducts />
      <CommentSection />
      
    </div>
  )
}

export default Home
