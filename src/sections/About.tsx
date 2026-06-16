import { SectionWrapper } from '../components/SectionWrapper'
import { about } from '../data/content'

export function About() {
  return (
    <SectionWrapper id="about" title="About Me" titleCenter>
      <div className="max-w-2xl mx-auto flex flex-col gap-4 text-center">
        {about.paragraphs.map((text, i) => (
          <p key={i} className="text-[#8b949e] leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    </SectionWrapper>
  )
}
