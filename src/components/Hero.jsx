import { motion } from 'framer-motion'
import { Download, FolderGit2, Mail } from 'lucide-react'
import { profile } from '../data'

const blobs = [
  { c: 'bg-violet/40', s: 'left-[8%] top-[18%] h-72 w-72', x: [0, 60, 0], y: [0, 40, 0] },
  { c: 'bg-electric/30', s: 'right-[6%] top-[30%] h-80 w-80', x: [0, -50, 0], y: [0, -30, 0] },
  { c: 'bg-indigo-500/30', s: 'left-[40%] bottom-[8%] h-64 w-64', x: [0, 30, 0], y: [0, -50, 0] },
]

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-ink via-navy to-ink">
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '48px 48px' }} />
      {blobs.map((b, i) => (
        <motion.div key={i} className={`absolute rounded-full blur-3xl ${b.c} ${b.s}`} animate={{ x: b.x, y: b.y }} transition={{ duration: 14 + i * 3, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <div className="relative mx-auto max-w-6xl px-5 pt-24">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass inline-block px-4 py-1.5 text-sm text-electric">Hi, I’m {profile.name}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
          <span className="grad-text">{profile.headline}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-5 text-lg font-medium text-slate-200">{profile.subtitle}</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-3 max-w-xl text-slate-400">{profile.intro}</motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary"><FolderGit2 size={18} />View My Projects</a>
          <a href="#contact" className="btn-ghost"><Mail size={18} />Contact Me</a>
          <a href={profile.resume} download="Polsani_Arun_Resume.pdf" className="btn-ghost"><Download size={18} />Download Resume</a>
        </motion.div>
      </div>
    </section>
  )
}
