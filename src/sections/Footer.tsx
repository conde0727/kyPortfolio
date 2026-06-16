export function Footer() {
  return (
    <footer className="border-t border-[#30363d] py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-[#10b981] font-bold text-lg tracking-tight">KY.</span>
<p className="text-xs text-[#8b949e]">
          © {new Date().getFullYear()} KylaConde
        </p>
      </div>
    </footer>
  )
}
