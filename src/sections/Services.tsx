import { SectionWrapper } from '../components/SectionWrapper'
import { services } from '../data/content'

export function Services() {
  return (
    <SectionWrapper id="services" title="What I Can Do">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-3 hover:border-[#10b981]/40 transition-colors"
          >
            <span className="text-4xl">{service.emoji}</span>
            <h3 className="font-semibold text-[#e6edf3]">{service.title}</h3>
            <p className="text-sm text-[#8b949e] leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
