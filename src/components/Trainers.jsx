const trainers = [
  {
    name: 'Rohit Sharma',
    role: 'Strength Coach',
    experience: '10+ years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
    desc: 'Specializes in powerlifting and strength conditioning.',
  },
  {
    name: 'Aman Verma',
    role: 'Personal Trainer',
    experience: '8+ years',
    image: 'https://images.unsplash.com/photo-1583473848882-f64b1b9cd5fe?q=80&w=2070&auto=format&fit=crop',
    desc: 'Expert in body transformation and customized fitness plans.',
  },
  {
    name: 'Neha Singh',
    role: "Women's Fitness Coach",
    experience: '7+ years',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1974&auto=format&fit=crop',
    desc: 'Dedicated to empowering women through fitness and wellness.',
  },
  {
    name: 'Rahul Patel',
    role: 'Functional Training Expert',
    experience: '9+ years',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop',
    desc: 'Certified in functional movement and athletic performance.',
  },
]

export default function Trainers() {
  return (
    <section id="trainers" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black via-gym-dark/20 to-gym-black" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Our Team</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Meet Our <span className="text-gradient">Expert Trainers</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Certified professionals dedicated to helping you reach your fitness potential.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trainers.map((trainer, idx) => (
            <div
              key={trainer.name}
              className="glass-card rounded-2xl overflow-hidden card-hover group"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="relative overflow-hidden h-72">
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${trainer.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-gym-orange/80 text-white text-xs font-semibold">
                    {trainer.experience}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white">{trainer.name}</h3>
                <p className="text-gym-orange text-sm font-semibold mb-2">{trainer.role}</p>
                <p className="text-gray-400 text-sm">{trainer.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
