import { useEffect, useRef, useState } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rahul Gupta',
    role: 'Member since 2022',
    content: 'Excellent trainers and amazing atmosphere. Highly recommended for anyone serious about fitness. The personalized attention is unmatched.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Member since 2023',
    content: 'Joined for weight loss and lost 15 kg in 4 months! The diet guidance and trainers support made all the difference in my journey.',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    role: 'Member since 2021',
    content: 'Best gym in Indore! State-of-the-art equipment, clean environment, and the trainers really know their craft. Worth every penny.',
    rating: 5,
  },
  {
    name: 'Sneha Verma',
    role: 'Member since 2023',
    content: 'The women\'s fitness program is incredible. Neha ma\'am designed a perfect routine for me. Great atmosphere for women to work out comfortably.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Member since 2020',
    content: 'Have been a member for over 3 years now. The transformation in my physique and confidence is unreal. Thank you, Sunrise team!',
    rating: 5,
  },
  {
    name: 'Anjali Jain',
    role: 'Member since 2024',
    content: 'As a beginner, I was nervous about joining a gym but the trainers here made me feel welcomed. The guidance and support is truly exceptional.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(intervalRef.current)
  }, [])

  const goTo = (idx) => {
    setActiveIndex(idx)
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 4000)
  }

  return (
    <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 section-gradient" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gym-orange/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            What Our <span className="text-gradient">Members Say</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Real stories from real members who transformed their lives with us.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px]">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-700 ${
                  idx === activeIndex
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-20 pointer-events-none'
                }`}
              >
                <div className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 text-center">
                  <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-gym-orange/30 mx-auto mb-3 sm:mb-4" />
                  <div className="flex justify-center gap-1 mb-4 sm:mb-5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-gym-orange text-gym-orange" />
                    ))}
                  </div>
                  <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6 italic">
                    "{t.content}"
                  </p>
                  <div>
                    <p className="text-white font-bold text-lg">{t.name}</p>
                    <p className="text-gym-orange text-sm font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'bg-gym-orange w-8' : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
