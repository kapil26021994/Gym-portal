import { useState } from 'react'
import { Play, Clock, BarChart3, X } from 'lucide-react'

const categories = ['All', 'Strength', 'Cardio', 'HIIT', 'Flexibility', 'Full Body']

const videos = [
  {
    id: 'cbKkB3POqaY',
    title: 'Full Body Workout for Beginners',
    category: 'Full Body',
    duration: '25 min',
    level: 'Beginner',
    thumbnail: 'https://img.youtube.com/vi/cbKkB3POqaY/maxresdefault.jpg',
  },
  {
    id: 'DVD_gIdPr-o',
    title: 'Home HIIT Burn - No Equipment',
    category: 'HIIT',
    duration: '20 min',
    level: 'Intermediate',
    thumbnail: 'https://img.youtube.com/vi/DVD_gIdPr-o/maxresdefault.jpg',
  },
  {
    id: 'JofVPb0wtv8',
    title: 'Strength Training for Muscle Building',
    category: 'Strength',
    duration: '35 min',
    level: 'Advanced',
    thumbnail: 'https://img.youtube.com/vi/JofVPb0wtv8/maxresdefault.jpg',
  },
  {
    id: 'QTDbxTT8Pm8',
    title: '20 Min Cardio Blast',
    category: 'Cardio',
    duration: '20 min',
    level: 'Intermediate',
    thumbnail: 'https://img.youtube.com/vi/QTDbxTT8Pm8/maxresdefault.jpg',
  },
  {
    id: 's-1vMbAgYWU',
    title: 'Yoga for Flexibility & Mobility',
    category: 'Flexibility',
    duration: '30 min',
    level: 'All Levels',
    thumbnail: 'https://img.youtube.com/vi/s-1vMbAgYWU/maxresdefault.jpg',
  },
  {
    id: 'eqTF-rDHm2I',
    title: 'Advanced HIIT & Strength Combo',
    category: 'HIIT',
    duration: '40 min',
    level: 'Advanced',
    thumbnail: 'https://img.youtube.com/vi/eqTF-rDHm2I/maxresdefault.jpg',
  },
  {
    id: 'aWadQMEngCA',
    title: 'Upper Body Strength Workout',
    category: 'Strength',
    duration: '30 min',
    level: 'Intermediate',
    thumbnail: 'https://img.youtube.com/vi/aWadQMEngCA/maxresdefault.jpg',
  },
  {
    id: 'MxLL9Scvmzo',
    title: 'Low Impact Cardio for Beginners',
    category: 'Cardio',
    duration: '25 min',
    level: 'Beginner',
    thumbnail: 'https://img.youtube.com/vi/MxLL9Scvmzo/maxresdefault.jpg',
  },
  {
    id: 'itJE4neqDJw',
    title: 'Full Body Stretching Routine',
    category: 'Flexibility',
    duration: '15 min',
    level: 'All Levels',
    thumbnail: 'https://img.youtube.com/vi/itJE4neqDJw/maxresdefault.jpg',
  },
]

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [playing, setPlaying] = useState(null)

  const filtered = activeCategory === 'All'
    ? videos
    : videos.filter((v) => v.category === activeCategory)

  return (
    <section id="videos" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gym-black via-gym-dark/30 to-gym-black" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <span className="text-gym-orange font-semibold tracking-widest uppercase text-sm">Exercise Library</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-white">
            Workout <span className="text-gradient">Videos</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Follow along with our expert-led exercise demonstrations from anywhere.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'gradient-btn text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((video) => (
            <div
              key={video.id}
              className="glass-card rounded-2xl overflow-hidden card-hover group"
            >
              <div
                className="relative aspect-video bg-gym-dark cursor-pointer overflow-hidden"
                onClick={() => setPlaying(video.id)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop'
                  }}
                />
                <div className="absolute inset-0 bg-gym-black/40 flex items-center justify-center group-hover:bg-gym-black/50 transition-all">
                  <div className="w-16 h-16 rounded-full bg-gym-orange/90 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-gym-orange/30">
                    <Play className="w-7 h-7 text-white ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-white font-bold text-sm sm:text-base mb-3 line-clamp-2">
                  {video.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gym-orange" />
                    {video.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-gym-orange" />
                    {video.level}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-gym-orange/10 text-gym-orange text-xs font-medium">
                    {video.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {playing && (
        <div
          className="fixed inset-0 z-[70] bg-gym-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPlaying(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/60 hover:text-white transition-colors z-10"
            onClick={() => setPlaying(null)}
            aria-label="Close video"
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
          <div
            className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-gym-orange/10"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${playing}?autoplay=1&rel=0`}
              title="Exercise Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </section>
  )
}
