import Section from './Section'
import Icon from './Icon'
import { skills } from '../data'

const label = { 1: 'Learning', 2: 'Familiar' }

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills" intro="An honest view of where I am: tools I’m comfortable with and ones I’m still learning.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {skills.map((s) => (
          <div key={s.name} className="glass p-5 transition hover:-translate-y-1 hover:border-electric/40">
            <Icon name={s.icon} className="text-electric" size={26} />
            <h3 className="mt-3 font-semibold text-white">{s.name}</h3>
            <div className="mt-3 flex items-center gap-1.5" aria-label={label[s.level]}>
              {[1, 2].map((d) => (<span key={d} className={`h-2 w-2 rounded-full ${d <= s.level ? 'bg-gradient-to-r from-violet to-electric' : 'bg-white/15'}`} />))}
              <span className="ml-2 text-xs text-slate-400">{label[s.level]}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
