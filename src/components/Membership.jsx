import { Check, ArrowRight, Dumbbell, Zap, Crown } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    price: '999',
    period: '/month',
    icon: Dumbbell,
    features: ['Gym Access', 'Cardio Area', 'Locker Facility', 'Morning/Evening Shift'],
    highlighted: false,
  },
  {
    name: 'Standard',
    price: '1,999',
    period: '/month',
    icon: Zap,
    features: ['Everything in Basic', 'Group Classes', 'Diet Tips', 'Trainer Guidance', 'Free Wifi'],
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Premium',
    price: '3,499',
    period: '/month',
    icon: Crown,
    features: ['Unlimited Access', 'Personal Trainer', 'Customized Workout Plan', 'Diet Consultation', 'Body Analysis', 'Free Supplements'],
    highlighted: false,
  },
]

export default function Membership() {
  return (
    <section id="plans" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black via-gym-dark/30 to-gym-black" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Membership Plans</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Choose Your{' '}
            <span className="text-gradient">Perfect Plan</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Flexible membership options designed to fit your lifestyle and fitness goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 sm:p-8 card-hover ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-gym-orange/10 to-gym-dark border-2 border-gym-orange/40'
                    : 'glass-card border border-white/5'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 gradient-btn px-6 py-2 rounded-full text-white text-sm font-bold whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div className={`w-14 h-14 rounded-xl bg-gym-orange/10 flex items-center justify-center mb-5 ${plan.highlighted ? 'bg-gym-orange/20' : ''}`}>
                  <Icon className="w-7 h-7 text-gym-orange" />
                </div>

                <h3 className={`text-2xl font-bold ${plan.highlighted ? 'text-gym-orange' : 'text-white'} mb-1`}>
                  {plan.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black text-white">₹{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-300">
                      <Check className={`w-5 h-5 ${plan.highlighted ? 'text-gym-orange' : 'text-green-400'} flex-shrink-0`} />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm transition-all duration-300 ${
                    plan.highlighted
                      ? 'gradient-btn text-white'
                      : 'border border-white/20 text-white hover:bg-gym-orange hover:border-gym-orange'
                  }`}
                >
                  Join Now
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
