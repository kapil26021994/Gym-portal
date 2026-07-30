import { useEffect, useState, useRef } from 'react'
import { Users, Award, Clock, TrendingUp, ArrowRight } from 'lucide-react'

const stats = [
  { icon: Users, value: 1500, suffix: '+', label: 'Happy Members' },
  { icon: Award, value: 25, suffix: '+', label: 'Expert Trainers' },
  { icon: Clock, value: 8, suffix: '+', label: 'Years Experience' },
  { icon: TrendingUp, value: 5000, suffix: '+', label: 'Transformations' },
]

function AnimatedStat({ icon: Icon, value, suffix, label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [hasStarted, value])

  return (
    <div ref={ref} className="text-center p-4 sm:p-6">
      <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gym-orange/10 flex items-center justify-center">
        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-gym-orange" />
      </div>
      <div className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-1">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-[10px] sm:text-sm uppercase tracking-wider font-medium">{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,107,0,0.15)_0%,_transparent_70%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black/30 via-gym-black/50 to-gym-black" aria-hidden="true" />

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-2 rounded-full bg-gym-orange/10 border border-gym-orange/20 text-gym-orange text-sm font-semibold tracking-wider uppercase">
                Indore's Premium Fitness Destination
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight animate-fade-in-up">
              <span className="text-white">Transform Your</span>
              <br />
              <span className="text-gradient">Body</span>
              <span className="text-white">, Transform Your</span>
              <br />
              <span className="text-gradient">Life</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Start your fitness journey at Sunrise Gymnesium — where expert trainers,
              premium equipment, and a motivating community help you become your strongest self.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <a
                href="#plans"
                className="gradient-btn px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2"
              >
                Join Today
                <ArrowRight className="w-4 h-5 sm:w-5" />
              </a>
              <a
                href="#plans"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-white/20 text-white font-bold text-sm sm:text-base hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                View Membership Plans
              </a>
            </div>
          </div>

          <div className="hidden lg:block animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-gym-orange/20 to-transparent blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
                alt="Member training at Sunrise Gymnesium fitness center in Indore"
                className="relative rounded-2xl shadow-2xl shadow-gym-orange/10"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="glass-card rounded-2xl p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            {stats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
