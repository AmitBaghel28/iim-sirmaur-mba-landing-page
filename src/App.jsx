import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'

import Eligibility from './components/Eligibility'
import LeadForm from './components/LeadForm'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Eligibility />
      <LeadForm />
      <Footer />
    </>
  )
}

export default App