import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, slug } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="font-display text-lg font-extrabold text-white">PGR<span className="grad-text"> Tech</span></a>
        <ul className="hidden gap-6 text-sm lg:flex">
          {nav.map((n) => (<li key={n}><a href={`#${slug(n)}`} className="text-slate-400 transition hover:text-white">{n}</a></li>))}
        </ul>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-white/10 bg-navy/95 px-5 py-3 lg:hidden">
          {nav.map((n) => (<li key={n}><a href={`#${slug(n)}`} onClick={() => setOpen(false)} className="block py-2.5 text-slate-300">{n}</a></li>))}
        </ul>
      )}
    </header>
  )
}
