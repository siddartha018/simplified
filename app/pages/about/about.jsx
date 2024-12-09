import React from 'react'
import AboutHeader from './sections/aboutheader'
import Impact from './sections/impact'
import Values from './sections/values'
import Experts from './sections/experts'
import Footer from '../home/sections/footer'
const about = () => {
  return (
    <div>
        <AboutHeader/>
        <Impact/>
        <Values/>
        {/* <Experts/> */}
        <Footer/>
    </div>  
  )
}

export default about