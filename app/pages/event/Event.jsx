import React from 'react'
import EventHeader from './sections/eventheader'
import EventsGrid from './sections/events'
import Footer from '../home/sections/footer'
import EventCarousel from './sections/eventcarousel'
const Event = () => {
  return (
    <div>
        <EventHeader/>
        <EventsGrid/>
        <EventCarousel/>
        <Footer/>
    </div>
  )
}

export default Event