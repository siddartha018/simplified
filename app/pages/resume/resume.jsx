import React from 'react'
import ResumeHeader from './sections/resumeheader'
import ResumeTemplate from './sections/resumetemplate'
import Interviewers from './sections/interviewers'
import Features from './sections/features'
import Counters from './sections/counters'
import WorkProcess from './sections/workprocess'
import Testimonials from './sections/testimonials'
import PriceCards from './sections/pricecards'
import Faq from '../home/sections/faq'
import Footer from '../home/sections/footer'
const resume = () => {
  return (
    <div>
        <ResumeHeader/>
        <ResumeTemplate/>
        
        <Interviewers/>
        <Features/>
        <Counters/>
        <WorkProcess/>
        <Testimonials/>
        <PriceCards/>
        <Faq/>
        <Footer/>
    </div>
  )
}

export default resume