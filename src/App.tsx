import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">
      {/* NavBar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d1117]/90 backdrop-blur border-b border-[#30363d]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-[#10b981] font-bold text-xl tracking-tight">KY.</span>
          <div className="hidden md:flex gap-8 text-sm text-[#8b949e]">
            <a href="#projects" className="hover:text-[#e6edf3] transition-colors">Projects</a>
            <a href="#student-life" className="hover:text-[#e6edf3] transition-colors">Student Life</a>
            <a href="#certificates" className="hover:text-[#e6edf3] transition-colors">Certificates</a>
            <a href="#growth" className="hover:text-[#e6edf3] transition-colors">Growth</a>
            <a href="#contact" className="hover:text-[#e6edf3] transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Sections will go here */}
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <p className="text-[#8b949e]">Portfolio scaffold — sections loading...</p>
        </div>
      </main>
    </div>
  )
}

export default App
