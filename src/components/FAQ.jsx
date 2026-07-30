import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What are your gym timings?',
    a: 'We are open from 5:00 AM to 11:00 PM, Monday through Saturday, and 6:00 AM to 10:00 PM on Sundays and public holidays. Flexible shifts are available for members.',
  },
  {
    q: 'Do you offer personal training?',
    a: 'Absolutely! Our certified personal trainers provide one-on-one coaching sessions tailored to your specific goals. Personal training is included in our Premium plan and available as an add-on for other plans.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes, we offer a 3-day free trial pass for all newcomers. Come experience our facility, meet our trainers, and see if Sunrise Gymnesium is the right fit for you!',
  },
  {
    q: 'Do you provide diet guidance?',
    a: 'Yes, our Standard and Premium membership plans include professional diet consultation and nutrition tips. Our trainers work with you to create a meal plan that complements your workout routine.',
  },
  {
    q: 'Are beginners welcome?',
    a: 'Absolutely! We welcome members of all fitness levels — from complete beginners to professional athletes. Our trainers specialize in guiding beginners with proper form, technique, and progressive programs.',
  },
  {
    q: 'Is parking available?',
    a: 'Yes, we have ample parking space available for all our members at no additional cost. The gym is also easily accessible by public transport.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black via-gym-dark/20 to-gym-black" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Everything you need to know about Sunrise Gymnesium.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-white font-semibold text-base pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gym-orange flex-shrink-0 transition-transform duration-300 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIdx === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
