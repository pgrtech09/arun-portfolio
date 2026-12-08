import Section from './Section'
import { GraduationCap } from 'lucide-react'
import { education as e } from '../data'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="glass flex items-start gap-5 p-6 sm:p-8">
        <div className="rounded-xl bg-gradient-to-br from-violet to-electric p-3 text-white"><GraduationCap size={28} /></div>
        <div>
          <h3 className="font-display text-xl font-bold text-white">{e.degree}</h3>
          <p className="mt-1 text-slate-200">{e.college}</p>
          <p className="text-slate-400">{e.place}</p>
          <p className="mt-2 text-sm text-electric">{e.university}</p>
        </div>
      </div>
    </Section>
  )
}
