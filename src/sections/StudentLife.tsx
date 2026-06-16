import { useState, useEffect } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { SectionWrapper } from '../components/SectionWrapper'
import { photos } from '../data/content'

export function StudentLife() {
  const [startIndex, setStartIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [visible, setVisible] = useState(window.innerWidth < 768 ? 2 : 4)

  useEffect(() => {
    const onResize = () => setVisible(window.innerWidth < 768 ? 2 : 4)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const canPrev = startIndex > 0
  const canNext = startIndex + visible < photos.length

  const prev = () => setStartIndex((i) => Math.max(0, i - 1))
  const next = () => setStartIndex((i) => Math.min(photos.length - visible, i + 1))

  const slides = photos
    .filter((p) => p.src !== '')
    .map((p) => ({ src: p.src, alt: p.alt }))

  const openPhoto = (i: number) => {
    const slide = slides.findIndex((s) => s.src === photos[i].src)
    if (slide >= 0) {
      setLightboxIndex(slide)
      setLightboxOpen(true)
    }
  }

  return (
    <SectionWrapper id="student-life" title="My Gallery">
      <div className="relative">
        {/* Sliding track */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${startIndex * (100 / visible)}%)` }}
          >
            {photos.map((photo, i) => (
              <div key={i} className="flex-shrink-0 px-1.5" style={{ width: `${100 / visible}%` }}>
                <button
                  onClick={() => openPhoto(i)}
                  className="w-full aspect-square rounded-xl overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] group"
                  aria-label={photo.alt}
                >
                  {photo.src ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#161b22] border border-[#30363d] flex flex-col items-center justify-center gap-2 group-hover:border-[#10b981]/30 transition-colors">
                      <span className="text-2xl">📷</span>
                      <span className="text-xs text-[#30363d]">Coming soon</span>
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Prev button */}
        <button
          onClick={prev}
          disabled={!canPrev}
          className="absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0d1117] border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#10b981]/50 flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous"
        >
          ‹
        </button>

        {/* Next button */}
        <button
          onClick={next}
          disabled={!canNext}
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0d1117] border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#10b981]/50 flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next"
        >
          ›
        </button>
      </div>

      {slides.length > 0 && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={slides}
          index={lightboxIndex}
        />
      )}
    </SectionWrapper>
  )
}
