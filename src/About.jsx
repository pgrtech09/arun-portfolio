import Section from './Section'
import { education } from '../data'

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="glass grid gap-6 p-6 sm:p-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 leading-relaxed">
          <p>I’m Polsani Arun, a B.Tech student in Computer Science and Engineering (Artificial Intelligence & Machine Learning) at {education.college}, Karimnagar, studying under JNTUH’s R25 regulation.</p>
          <p>I enjoy exploring new technologies and building practical projects, from attendance and student management tools to workspace platforms and AI-assisted study ideas. Each project is a chance to learn something new and ship something useful.</p>
          <p>My long-term goal is to become an entrepreneur and grow PGR Tech into a company that builds real-world software people rely on.</p>
        </div>
        <ul className="space-y-3 text-sm">
          {[['Focus', 'Web development, AI & ML'], ['Learning', 'React, Node.js, Supabase'], ['Goal', 'Build a technology company']].map(([k, v]) => (
            <li key={k} className="rounded-xl border border-white/10 bg-white/5 p-4"><span className="block text-slate-500">{k}</span><span className="text-white">{v}</span></li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
