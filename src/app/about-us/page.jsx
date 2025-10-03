import Navbar from '@/components/Navbar'
import React from 'react'
import Hero from './Hero'
import Card from './Card'
import Footer from './Footer'
import Timeline from './Timeline'

const page = () => {
  return (
    <div>
      <Navbar />
      <div className='flex flex-col text-center justify-center items-center space-y-3 m-auto mb-2 mt-50 px-14'>
        <h1 className="text-3xl font-bold text-green-600">Our mission</h1>
        <p className='text-5xl px-5 font-semibold'>We’re making homeownership simpler, faster — and most importantly, more accessible for all Americans.</p>
      </div>
      <Hero />
      {/* <Timeline /> */}
      <Card />

      <Footer />

    </div>
  )
}

export default page
