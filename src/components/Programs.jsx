import { useEffect, useRef } from 'react'
import { Flame, Dumbbell, TrendingUp, Shield, Activity, Zap, Heart, Wind, Venus, Target } from 'lucide-react'

const programs = [
  { icon: Flame, title: 'Weight Loss', description: 'Scientifically designed programs to shed fat effectively and build a lean physique.' },
  { icon: Dumbbell, title: 'Muscle Building', description: 'Progressive overload training for maximum muscle growth and strength gains.' },
  { icon: TrendingUp, title: 'Weight Gain', description: 'Structured nutrition and training plans for healthy weight gain.' },
  { icon: Shield, title: 'Strength Training', description: 'Build raw power with compound lifts and functional strength movements.' },
  { icon: Activity, title: 'Functional Training', description: 'Real-world movement patterns to improve daily performance and mobility.' },
  { icon: Zap, title: 'CrossFit', description: 'High-intensity functional movements performed at constantly varied workouts.' },
  { icon: Heart, title: 'HIIT', description: 'Alternating intense bursts of exercise with short recovery periods for maximum burn.' },
  { icon: Wind, title: 'Cardio', description: 'Improve cardiovascular health with targeted endurance and stamina workouts.' },
  { icon: Venus, title: "Women's Fitness", description: 'Tailored programs designed specifically for women\'s fitness goals.' },
  { icon: Target, title: 'Personal Training', description: 'One-on-one coaching with customized plans for rapid, guaranteed results.' },
]

export default function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 section-gradient" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gym-orange/3 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Training Programs</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Find Your <span className="text-gradient">Program</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Specialized training programs crafted by our experts to help you achieve specific results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {programs.map((prog, idx) => {
            const Icon = prog.icon
            return (
              <div
                key={prog.title}
                className="glass-card rounded-2xl p-6 card-hover group cursor-default"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gym-orange/10 flex items-center justify-center mb-4 group-hover:bg-gym-orange/20 transition-all">
                  <Icon className="w-6 h-6 text-gym-orange" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{prog.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{prog.description}</p>
                <a
                  href="#"
                  className="text-gym-orange text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Learn More &rarr;
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
