import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Header from './components/Header'
import Banner from './sections/Banner'
import Brand from './sections/Brand'
import Features from './sections/Features'
import Marquee from './sections/Marquee'
import Token from './sections/Token'
import Work from './sections/Work'
import Exchange from './sections/Exchange'
import Crypto from './sections/Crypto'
import FAQ from './sections/FAQ'
import Roadmap from './sections/Roadmap'
import Team from './sections/Team'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import ScrollToTop from './components/ScrollToTop'

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    })

    // Initialize data-background functionality
    const initBackgrounds = () => {
      const bgElements = document.querySelectorAll('[data-background]')
      bgElements.forEach((element) => {
        const bgUrl = element.getAttribute('data-background')
        if (bgUrl) {
          element.style.backgroundImage = `url(${bgUrl})`
        }
      })
    }

    initBackgrounds()
  }, [])

  return (
    <div className="App">
      <Preloader />
      <ScrollToTop />
      <Header />
      <main className="main-area fix">
        <Banner />
        <Brand />
        <Features />
        <Marquee />
        <Token />
        <div className="section-divider">
          <div className="container">
            <span></span>
          </div>
        </div>
        <Work />
        <Exchange />
        <Crypto />
        <FAQ />
        <div className="section-divider">
          <div className="container">
            <span></span>
          </div>
        </div>
        <Roadmap />
        <Team />
      </main>
      <Footer />
    </div>
  )
}

export default App
