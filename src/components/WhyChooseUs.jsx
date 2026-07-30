import { Shield, Dumbbell, Maximize, Heart, Timer, Users, Sparkles, Clock } from 'lucide-react'

const reasons = [
  { icon: Shield, title: 'Certified Trainers', description: 'Internationally certified professionals dedicated to your success.' },
  { icon: Dumbbell, title: 'Latest Equipment', description: 'State-of-the-art machines for every fitness goal.' },
  { icon: Maximize, title: 'Spacious Area', description: '2500+ sq ft of premium workout space.' },
  { icon: Heart, title: 'Cardio Zone', description: 'Modern cardio machines with individual screens.' },
  { icon: Timer, title: 'Strength Training', description: 'Complete free weights and resistance training.' },
  { icon: Users, title: 'Personal Guidance', description: 'One-on-one attention for faster results.' },
  { icon: Sparkles, title: 'Clean Environment', description: 'Sanitized equipment and hygienic facilities.' },
  { icon: Clock, title: 'Flexible Timings', description: 'Open early morning to late night.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 section-gradient" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Built for <span className="text-gradient">Excellence</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Everything you need to achieve your fitness goals under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {reasons.map((item, idx) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-6 card-hover group cursor-default"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gym-orange/10 flex items-center justify-center mb-5 group-hover:bg-gym-orange/20 transition-all duration-300">
                <item.icon className="w-7 h-7 text-gym-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
