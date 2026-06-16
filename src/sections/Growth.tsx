import { SectionWrapper } from '../components/SectionWrapper'
import { skills } from '../data/content'

export function Growth() {
  const skillCategories = Object.entries(skills) as [
    keyof typeof skills,
    string[]
  ][]

  return (
    <SectionWrapper id="growth" title="Growth">
      <div className="flex flex-col gap-6">
        {skillCategories.map(([category, items]) => (
          <div key={category}>
            <p className="text-xs text-[#10b981] mb-2">{category}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-md bg-[#0d1117] border border-[#30363d] text-[#e6edf3]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
