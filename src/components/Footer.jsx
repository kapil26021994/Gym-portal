import { Dumbbell, MapPin, Phone, Mail, ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Plans', href: '#plans' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos', href: '#videos' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'Facebook', href: '#', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
  { label: 'Instagram', href: '#', icon: 'M16 4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zm-4 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm3.5-6.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z' },
  { label: 'YouTube', href: '#', icon: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98l5.75 3.02z' },
  { label: 'Twitter', href: '#', icon: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
]

export default function Footer() {
  const [showBack, setShowBack] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowBack(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <footer className="relative bg-gym-dark/50 border-t border-white/5 pt-16 pb-8">
        <div className="absolute inset-0 bg-gradient-to-t from-gym-black/80 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-5">
              <a href="#home" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gym-orange to-gym-orange-dark flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-bold text-white">
                  Sunrise <span className="text-gym-orange">Gymnesium</span>
                </span>
              </a>
              <p className="text-gray-400 text-sm leading-relaxed">
                Indore's premier fitness destination. Transform your body, transform your life with expert trainers and premium equipment.
              </p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-gym-orange flex items-center justify-center transition-all duration-300 group"
                  >
                    <svg
                      className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-5">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-gym-orange transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-5">Programs</h4>
              <ul className="space-y-3">
                {['Weight Loss', 'Muscle Building', 'Strength Training', 'CrossFit', 'HIIT', "Women's Fitness"].map((p) => (
                  <li key={p}>
                    <a href="#programs" className="text-gray-400 hover:text-gym-orange transition-colors text-sm">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-5">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gym-orange flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400 text-sm">
                    Yadav Complex, 6, Airport Rd, Anjani Nagar, Indore, MP 452005
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gym-orange flex-shrink-0" />
                  <span className="text-gray-400 text-sm">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gym-orange flex-shrink-0" />
                  <span className="text-gray-400 text-sm">info@sunrisegymnesium.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Sunrise Gymnesium. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Designed with passion for fitness
            </p>
          </div>
        </div>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full gradient-btn flex items-center justify-center shadow-lg shadow-gym-orange/30 transition-all duration-500 ${
          showBack ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top of page"
        title="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </button>
    </>
  )
}
