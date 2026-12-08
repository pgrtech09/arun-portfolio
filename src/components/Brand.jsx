import Section from './Section'
import { Lightbulb, Rocket, Wrench } from 'lucide-react'

const pillars = [
  { i: Lightbulb, t: 'Useful digital products', d: 'Apps that solve everyday problems for students and teams.' },
  { i: Wrench, t: 'Innovative software', d: 'Clean, practical code shaped by constant learning.' },
  { i: Rocket, t: 'Technology solutions', d: 'Ideas taken from sketch to something people can use.' },
]

export default function Brand() {
  return (
    <Section id="pgr-tech" title="PGR Tech" intro="My personal technology brand. It is where my projects live and where my future company starts.">
      <div className="glass relative overflow-hidden p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet/30 blur-3xl" />
        <p className="relative max-w-2xl text-lg text-slate-200">PGR Tech exists to create useful digital products, innovative software and technology solutions that make work, study and daily life simpler.</p>
        <div className="relative mt-8 grid gap-4 md:grid-cols-3">
          {pillars.map(({ i: I, t, d }) => (
            <div key={t} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <I className="text-electric" size={24} /><h3 className="mt-3 font-semibold text-white">{t}</h3><p className="mt-1 text-sm text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
