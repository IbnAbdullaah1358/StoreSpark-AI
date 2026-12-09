import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Header.jsx'
import HeroSection from './HeroSection.jsx'
import CardsSection from './CardsSection.jsx'
import HowItWorks from './HowItWorksSection.jsx'
import Footer from './Footer.jsx'

function App () {

  return (

    <>

    <Header />
    <HeroSection />
    <CardsSection />
    <HowItWorks />
    <Footer />

    </>


  )

}

export default App