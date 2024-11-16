import React from 'react'
import PricingHeader from './sections/pricingheader'
import PriceCards from './sections/priceCards'
import Coupons from './sections/coupons'
import Footer from '../home/sections/footer'
const pricing = () => {
  return (
    <div>
        <PricingHeader/>
        <PriceCards/>
        <Coupons/>
        <Footer/>
    </div>
  )
}

export default pricing