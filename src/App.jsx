import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseUs from './components/WhyChooseUs'
import Membership from './components/Membership'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import BMICalculator from './components/BMICalculator'
import Videos from './components/Videos'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Dumbbell } from 'lucide-react'

function LoadingScreen() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[100] bg-gym-black flex items-center justify-center transition-opacity duration-500">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-gym-orange to-gym-orange-dark flex items-center justify-center animate-pulse-glow">
          <Dumbbell className="w-10 h-10 text-white" />
        </div>
        <div className="mt-6 text-2xl font-bold text-white">
          Sunrise <span className="text-gym-orange">Gymnesium</span>
        </div>
        <div className="mt-4 flex justify-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-gym-orange animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-3 h-3 rounded-full bg-gym-orange animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-3 h-3 rounded-full bg-gym-orange animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [loading])

  useEffect(() => {
    document.title = 'Best Gym in Indore | Sunrise Gymnesium'

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Sunrise Gymnesium is a premium fitness center in Indore offering strength training, weight loss, muscle building, personal training, cardio, and modern gym facilities.'
      )
    }
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-full focus:bg-gym-orange focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      {loading && <LoadingScreen />}
      <div className={`${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}>
        <main id="main-content">
          <Navbar />
          <Hero />
          <Videos />
          <About />
          <WhyChooseUs />
          <Membership />
          <Programs />
          <Trainers />
          <BMICalculator />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  )
}

export default App
