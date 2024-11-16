import React from 'react'
import CheckoutHeader from './sections/checkoutHeader'
import CheckoutBill from './sections/checkoutbill'
import Footer from '../home/sections/footer'
const checkout = () => {
  return (
    <div>
        <CheckoutHeader/>
        <CheckoutBill/>
        <Footer/>
    </div>
  )
}

export default checkout