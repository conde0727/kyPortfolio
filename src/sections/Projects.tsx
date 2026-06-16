import { SectionWrapper } from '../components/SectionWrapper'
import { projects } from '../data/content'

export function Projects() {
  return (
    <SectionWrapper id="projects" title="Featured Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden flex flex-col gap-4 hover:border-[#10b981]/40 transition-colors"
          >
            {/* Project image */}
            <div className="w-full aspect-video bg-[#0d1117] flex items-center justify-center overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-[#30363d]">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs">Screenshot coming soon</span>
                </div>
              )}
            </div>

            <div className="px-6 pb-6 flex flex-col gap-4">
            <div>
              <span className="text-xs text-[#10b981] uppercase tracking-wider font-medium">
                {project.label}
              </span>
              <h3 className="text-lg font-semibold text-[#e6edf3] mt-1">
                {project.title}
              </h3>
            </div>

            <p className="text-[#8b949e] text-sm leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-md bg-[#0d1117] border border-[#30363d] text-[#8b949e]"
                >
                  {tag}
                </span>
              ))}
            </div>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  )
}
