import { socialLinks, profilePhoto } from '../data/content'

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-[#0d1117]">

      <div className="w-full h-full flex flex-col md:flex-row">

      {/* ── Left: Content ── */}
      <div className="flex-1 flex flex-col justify-center px-6 pt-16 pb-16 md:pt-10">
        <div className="mx-auto md:ml-auto max-w-md pr-0 flex flex-col">

        {/* Available badge */}
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#10b981]/40 bg-[#10b981]/10 text-[#10b981] text-xs font-medium w-fit mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
          Available for work
        </span>

        {/* Intro */}
        <p className="text-[#8b949e] text-lg mb-2 tracking-wide">Hi, I am</p>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#e6edf3] tracking-tight leading-tight mb-4">
          Kyla Marie<br />S. Conde
        </h1>

        <p className="text-base md:text-lg text-[#10b981] font-medium mb-6 tracking-wide">
          IT Student · Developer · Builder
        </p>

        <p className="text-[#8b949e] text-sm md:text-base max-w-sm leading-relaxed mb-10">
          Passionate about technology and creativity, I enjoy building practical digital solutions and continuously growing my skills as a developer.
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={socialLinks.cv}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#10b981] text-white font-medium text-sm hover:bg-[#0d9e70] transition-colors"
          >
            View My CV ↗
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#30363d] text-[#e6edf3] text-sm hover:border-[#10b981]/50 hover:bg-[#10b981]/5 transition-colors"
          >
            Contact Me
          </a>
        </div>

        </div>
      </div>

      {/* ── Right: Photo ── */}
      <div className="w-full h-80 md:h-auto md:w-[45%] relative overflow-hidden">
        {profilePhoto ? (
          <>
            {/* Green glow behind photo */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[420px] h-[420px] rounded-full bg-[#10b981]/25 blur-[80px]" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[200px] h-[200px] rounded-full bg-[#10b981]/30 blur-[40px]" />
            <img
              src={profilePhoto}
              alt="Kyla Marie S. Conde"
              className="relative w-full h-full object-contain object-center md:object-left-bottom"
            />
            {/* Soft bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0d1117] to-transparent" />
            {/* Left edge fade into text panel */}
            <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-[#0d1117] to-transparent" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-8xl font-bold text-[#10b981]/20">K</span>
          </div>
        )}
      </div>

      </div>

    </section>
  )
}
