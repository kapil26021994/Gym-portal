import { useState } from 'react'
import { Calculator } from 'lucide-react'

export default function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [bmi, setBmi] = useState(null)

  const calculate = () => {
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    if (h > 0 && w > 0) {
      setBmi((w / (h * h)).toFixed(1))
    }
  }

  const getCategory = (val) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-400', recommendation: 'Focus on nutrient-rich meals and strength training to gain healthy weight.' }
    if (val < 25) return { label: 'Normal Weight', color: 'text-green-400', recommendation: 'Great shape! Maintain with a balanced diet and regular exercise.' }
    if (val < 30) return { label: 'Overweight', color: 'text-yellow-400', recommendation: 'Combine cardio with strength training and a balanced diet for best results.' }
    return { label: 'Obese', color: 'text-red-400', recommendation: 'Start with low-impact cardio and consult our trainers for a personalized plan.' }
  }

  return (
    <section className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-dark/30 to-gym-black" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gym-orange/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">BMI Calculator</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Know Your <span className="text-gradient">Body</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Calculate your Body Mass Index to understand where you stand.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="glass-card rounded-2xl p-5 sm:p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gym-orange/10 flex items-center justify-center">
                <Calculator className="w-6 h-6 text-gym-orange" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">BMI Calculator</h3>
                <p className="text-gray-400 text-sm">Enter your details below</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g., 175"
                  className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g., 70"
                  className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all"
                />
              </div>
              <button
                onClick={calculate}
                className="gradient-btn w-full py-3.5 rounded-xl text-white font-bold text-base"
              >
                Calculate BMI
              </button>
            </div>

            {bmi && (
              <div className="p-5 rounded-xl bg-gym-black/50 border border-white/5 space-y-3 animate-scale-in">
                <div className="text-center">
                  <span className="text-gray-400 text-sm">Your BMI Score</span>
                  <div className="text-5xl font-black text-white mt-1">{bmi}</div>
                </div>
                <div className="text-center">
                  <span className={`text-lg font-bold ${getCategory(parseFloat(bmi)).color}`}>
                    {getCategory(parseFloat(bmi)).label}
                  </span>
                </div>
                <p className="text-gray-400 text-sm text-center leading-relaxed">
                  {getCategory(parseFloat(bmi)).recommendation}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
