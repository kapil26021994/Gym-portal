import { useState } from 'react'
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const sanitize = (str) => str.replace(/<[^>]*>/g, '').trim()

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: sanitize(e.target.value) })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black via-gym-dark/20 to-gym-black" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Contact Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Ready to start your fitness journey? Reach out to us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6 reveal-left">
            <div className="glass-card rounded-2xl p-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gym-orange/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gym-orange" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Visit Us</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Sunrise Gymnesium<br />
                    Yadav Complex, 6, Airport Rd,<br />
                    Anjani Nagar, Indore,<br />
                    Madhya Pradesh 452005, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gym-orange/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gym-orange" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us</h4>
                  <p className="text-gray-400 text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gym-orange/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-gym-orange" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Email Us</h4>
                  <p className="text-gray-400 text-sm">info@sunrisegymnesium.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-64 border border-white/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.6!2d75.8!3d22.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQyJzAwLjAiTiA3NcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sunrise Gymnesium Location"
              />
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-green-600 hover:bg-green-700 transition-all text-white font-bold text-base"
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="reveal-right">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 sm:p-8 space-y-4 sm:space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Send a Message</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      maxLength={200}
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                <input
                  type="tel"
                  maxLength={20}
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  required
                  maxLength={2000}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="How can we help you?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-gym-black border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gym-orange/50 focus:ring-1 focus:ring-gym-orange/30 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="gradient-btn w-full py-3.5 rounded-xl text-white font-bold text-base flex items-center justify-center gap-2"
              >
                {submitted ? (
                  'Message Sent!'
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
