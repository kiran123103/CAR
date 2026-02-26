import React from 'react'
import Hero from './Hero'
import Servicesection from './Servicesection'
import EventTypeSection from './EventTypeSection'
import CTASection from './CTASection'

const Homepage = () => {
  return (
    <div className='bg-black min-h-screen'>
      <Hero/>
      <Servicesection/>
      <EventTypeSection/>

       {/* Captivating CTA : 3D EXPERIENCE */}
        <CTASection/>

    </div>
  )
}

export default Homepage
