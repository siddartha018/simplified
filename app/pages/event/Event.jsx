import React from 'react'
import EventHeader from './sections/eventheader'
import EventsGrid from './sections/events'
import Footer from '../home/sections/footer'
const Event = () => {
  return (
    <div>
        <EventHeader/>
        <EventsGrid/>
        <Footer/>
    </div>
  )
}

export default Event