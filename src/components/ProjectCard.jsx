import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink, Github } from 'lucide-react'
import Icon from './Icon'

function LinkBtn({ href, icon: I, children }) {
  return href
    ? <a href={href} target="_blank" rel="noreferrer" className="btn-ghost !py-2"><I size={16} />{children}</a>
    : <span className="btn-off !py-2" title="Add this link in src/data.js"><I size={16} />{children} (add link)</span>
}

export default function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="glass flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-violet/40">
      <div className="flex h-40 items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
        {p.image ? <img src={p.image} alt={`${p.name} preview`} className="h-full w-full object-cover" loading="lazy" /> : <Icon name={p.icon} size={56} className="text-white/90" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-white">{p.name}</h3>
        <p className="mt-2 text-sm text-slate-400">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (<li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{t}</li>))}
        </ul>
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn-primary mt-5 !py-2.5">
          View Project <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="flex flex-wrap gap-2 pt-4">
                <LinkBtn href={p.github} icon={Github}>GitHub</LinkBtn>
                <LinkBtn href={p.demo} icon={ExternalLink}>Live demo</LinkBtn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
