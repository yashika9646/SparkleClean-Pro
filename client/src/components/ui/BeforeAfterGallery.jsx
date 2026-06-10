import { useState, useRef, useEffect } from 'react'
import { MoveHorizontal } from 'lucide-react'
import FadeIn from './FadeIn'

const GALLERIES = [
  {
    id: 1,
    title: 'Deep Residential Clean',
    before: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop', // Messy kitchen placeholder
    after: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop',  // Clean kitchen placeholder
  },
  {
    id: 2,
    title: 'Move-Out Refresh',
    before: 'https://images.unsplash.com/photo-1595526114101-23b5b59005f3?q=80&w=1000&auto=format&fit=crop', // Messy living room
    after: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop',  // Clean living room
  }
]

function Slider({ item }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
    setSliderPosition(percent)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', () => setIsDragging(false))
      window.addEventListener('touchmove', handleTouchMove)
      window.addEventListener('touchend', () => setIsDragging(false))
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', () => setIsDragging(false))
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', () => setIsDragging(false))
    }
  }, [isDragging])

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-white font-medium pl-1">{item.title}</h3>
      <div 
        ref={containerRef}
        className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10"
        onMouseDown={(e) => { setIsDragging(true); handleMove(e.clientX); }}
        onTouchStart={(e) => { setIsDragging(true); handleMove(e.touches[0].clientX); }}
      >
        {/* After Image (Background) */}
        <img 
          src={item.after} 
          alt="After cleaning" 
          className="absolute inset-0 w-full h-full object-cover"
          draggable="false"
        />
        
        {/* Before Image (Foreground, clipped) */}
        <div 
          className="absolute inset-0 z-10 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={item.before} 
            alt="Before cleaning" 
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: '100%', minWidth: '100vw', maxWidth: 'none' }} // Ensure image doesn't squish
            draggable="false"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur text-white text-xs font-semibold tracking-widest uppercase">
          Before
        </span>
        <span className="absolute top-4 right-4 z-0 px-3 py-1 rounded-full bg-teal-500/80 backdrop-blur text-white text-xs font-semibold tracking-widest uppercase">
          After
        </span>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 z-30 w-1 bg-white cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-teal-600">
            <MoveHorizontal size={24} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfterGallery() {
  return (
    <section className="py-24 px-4 sm:px-6" style={{ background: 'rgba(15,23,42,0.5)' }}>
      <FadeIn className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Our Results</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mt-3 mb-4">
            See the <span className="gradient-text">Difference</span>
          </h2>
          <p className="text-navy-400 max-w-xl mx-auto">Drag the slider to reveal the SparkleClean Pro transformation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GALLERIES.map((g, i) => (
            <FadeIn key={g.id} delay={i * 0.2}>
              <Slider item={g} />
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
