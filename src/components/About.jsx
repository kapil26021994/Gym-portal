import { ArrowRight, CheckCircle } from 'lucide-react'

const highlights = [
  { label: 'Modern Equipment', color: 'from-green-400 to-emerald-500' },
  { label: 'Professional Trainers', color: 'from-blue-400 to-indigo-500' },
  { label: 'Friendly Environment', color: 'from-purple-400 to-pink-500' },
  { label: 'Premium Hygiene', color: 'from-cyan-400 to-teal-500' },
  { label: 'Affordable Membership', color: 'from-gym-orange to-gym-orange-dark' },
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-dark/50 to-gym-black" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gym-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gym-orange/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="reveal-left">
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden shadow-2xl shadow-gym-orange/10"
              >
                <img
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2070&auto=format&fit=crop"
                  alt="Sunrise Gymnesium interior"
                  className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gym-orange flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">8+</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Years of</p>
                    <p className="text-gym-orange font-bold">Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-right space-y-6">
            <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">About Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Welcome to{' '}
              <span className="text-gradient">Sunrise Gymnesium</span>
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              At Sunrise Gymnesium, we believe fitness is not just about lifting weights —
              it's about transforming your lifestyle. Located in the heart of Indore, we offer
              a premium workout experience with cutting-edge equipment, certified trainers,
              and a supportive community that pushes you to achieve your best.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Whether you're a beginner or a seasoned athlete, our tailored programs and
              welcoming environment ensure you get the most out of every workout session.
              Your transformation starts here.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {highlights.map((h) => (
                <div key={h.label} className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className={`w-5 h-5 bg-gradient-to-br ${h.color} rounded-full text-white p-0.5 flex-shrink-0`} />
                  <span className="text-sm">{h.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#programs"
              className="gradient-btn inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-bold text-sm sm:text-base mt-4 w-full sm:w-auto"
            >
              Learn More
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
