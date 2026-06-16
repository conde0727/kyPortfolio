import { useState, useEffect } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { SectionWrapper } from '../components/SectionWrapper'
import { certificates } from '../data/content'

export function Certificates() {
  const [startIndex, setStartIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [visible, setVisible] = useState(window.innerWidth < 768 ? 1 : 2)

  useEffect(() => {
    const onResize = () => setVisible(window.innerWidth < 768 ? 1 : 2)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const canPrev = startIndex > 0
  const canNext = startIndex + visible < certificates.length

  const prev = () => setStartIndex((i) => Math.max(0, i - 1))
  const next = () => setStartIndex((i) => Math.min(certificates.length - visible, i + 1))

  const slides = certificates
    .filter((c) => c.image)
    .map((c) => ({ src: c.image, alt: c.name }))

  const openLightbox = (i: number) => {
    const slide = slides.findIndex((s) => s.src === certificates[i].image)
    if (slide >= 0) {
      setLightboxIndex(slide)
      setLightboxOpen(true)
    }
  }

  return (
    <SectionWrapper id="certificates" title="Certificates">
      <div className="relative">
        {/* Sliding track */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${startIndex * (100 / visible)}%)` }}
          >
            {certificates.map((cert, i) => (
              <div key={i} className="flex-shrink-0 px-2" style={{ width: `${100 / visible}%` }}>
                <div
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-[#30363d] bg-[#161b22] flex items-center justify-center cursor-pointer group hover:border-[#10b981]/40 transition-colors"
                  onClick={() => openLightbox(i)}
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-[#30363d]">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-xs text-center px-2">Coming soon</span>
                    </div>
                  )}
                </div>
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
