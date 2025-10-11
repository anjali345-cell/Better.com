import React from 'react'
import Navbar from './Navbar'
import Card from './Card'
import MortgageCalculatorPage from './Calculator'
import Footer from './Footer'
import Hero from './Hero'
import Hero2 from './Hero2'

const page = () => {
    return (
        <div>
            <Navbar />
            <MortgageCalculatorPage />
            <Hero />
            <Hero2 />
            <Card />
            <Footer />
        </div>
    )

}

export default page
