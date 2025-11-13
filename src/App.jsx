import { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackgroundAnimation from './components/BackgroundAnimation'

function App() {
  const [showPreloader, setShowPreloader] = useState(true)

  const handlePreloaderComplete = () => {
    setShowPreloader(false)
  }

  return (
    <>
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      {!showPreloader && (
        <div className="min-h-screen relative">
          <BackgroundAnimation />
          <div className="relative z-10">
            <Navbar />
            <Hero />
            <About />
            <Menu />
            <Testimonials />
            <Contact />
            <Footer />
          </div>
        </div>
      )}
    </>
  )
}

export default App

