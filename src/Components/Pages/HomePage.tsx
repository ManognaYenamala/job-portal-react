import React from 'react'
import Header from '../Header/Header'
import NavLinks from '../Header/NavLinks'
import DreamJob from '../LandingPage/DreamJob'
import Companies from '../LandingPage/Companies'
import JobCategory from '../LandingPage/JobCategory'
import Working from '../LandingPage/Working'
import Testimonials from '../LandingPage/Testimonials'
import Subscribe from '../LandingPage/Subscribe'
import Footer from '../Footer/Footer'

const HomePage = () => {
  return (
    <div className='min-h-[100vh] bg-mine-shaft-950 font-["poppins"]'>
      
      <DreamJob/>
      <div className='space-y-15'>
          <Companies/>
          <JobCategory/>
          <Working/>
          <Testimonials/>
          <Subscribe/>
          
      </div>
      
      
    </div>
  )
}

export default HomePage