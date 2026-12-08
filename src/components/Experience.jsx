import Section from './Section'
import Icon from './Icon'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section id="experience" title="Experience & Achievements" intro="Internships, certifications, workshops and achievements will be added here as they happen.">
      <div className="grid gap-4 sm:grid-cols-2">
        {experience.map((x) => (
          <div key={x.type} className={`glass p-5 ${x.placeholder ? 'border-dashed' : ''}`}>
            <div className="flex items-center gap-3"><Icon name={x.icon} className="text-electric" size={22} /><span className="text-sm text-slate-400">{x.type}</span>
              {x.placeholder && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-400">Placeholder</span>}</div>
            <h3 className="mt-3 font-semibold text-white">{x.title}</h3>
            <p className="text-sm text-slate-300">{x.org}</p>
            <p className="mt-1 text-sm text-slate-500">{x.note}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
