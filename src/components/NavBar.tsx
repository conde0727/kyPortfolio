import { useState, useEffect } from 'react'
import { socialLinks } from '../data/content'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Gallery', href: '#student-life' },
  { label: 'Contact', href: '#contact' },
]

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setIsOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0d1117]/95 backdrop-blur shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-[#10b981] font-bold text-xl tracking-tight">
          KY.
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#8b949e] hover:text-[#e6edf3] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={socialLinks.cv}
            target="_blank"
            rel="noreferrer"
            className="text-sm px-4 py-1.5 rounded-lg border border-[#10b981] text-[#10b981] hover:bg-[#10b981]/10 transition-colors"
          >
            CV ↗
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 text-[#8b949e] hover:text-[#e6edf3] transition-colors"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
              isOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
              isOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 border-b border-[#30363d]' : 'max-h-0'
        } bg-[#0d1117]`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="text-sm text-[#8b949e] hover:text-[#e6edf3] transition-colors py-1"
            >
              {l.label}
            </a>
          ))}
          <a
            href={socialLinks.cv}
            target="_blank"
            rel="noreferrer"
            onClick={close}
            className="text-sm text-[#10b981] py-1"
          >
            View CV ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
