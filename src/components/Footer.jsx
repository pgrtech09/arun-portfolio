import { ArrowUp, Github, Mail } from 'lucide-react'
import { profile, nav, slug } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.brand}</p>
        <ul className="flex flex-wrap justify-center gap-4 text-slate-400">
          {nav.slice(0, 4).map((n) => (<li key={n}><a href={`#${slug(n)}`} className="hover:text-white">{n}</a></li>))}
        </ul>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white"><Mail size={18} /></a>
          <a href="#home" aria-label="Back to top" className="glass p-2 hover:text-white"><ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
