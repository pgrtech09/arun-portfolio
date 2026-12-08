import { useState } from 'react'
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const rules = {
  name: (v) => (v.trim().length < 2 ? 'Enter your name (at least 2 characters).' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address.'),
  subject: (v) => (v.trim().length < 3 ? 'Enter a subject (at least 3 characters).' : ''),
  message: (v) => (v.trim().length < 10 ? 'Write a message of at least 10 characters.' : ''),
}
const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)

  const change = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: rules[k](e.target.value) }) }
  const submit = (e) => {
    e.preventDefault()
    const next = Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](f[k])]))
    setErr(next)
    if (Object.values(next).some(Boolean)) return
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    setSent(true); setF(empty)
  }

  const field = 'mt-1 w-full rounded-xl border bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-electric'
  const input = (k, label, type = 'text') => (
    <label className="block text-sm">{label}
      {k === 'message'
        ? <textarea rows="5" value={f[k]} onChange={change(k)} className={`${field} ${err[k] ? 'border-red-400' : 'border-white/10'}`} aria-invalid={!!err[k]} />
        : <input type={type} value={f[k]} onChange={change(k)} className={`${field} ${err[k] ? 'border-red-400' : 'border-white/10'}`} aria-invalid={!!err[k]} />}
      {err[k] && <span role="alert" className="mt-1 block text-xs text-red-400">{err[k]}</span>}
    </label>
  )

  return (
    <Section id="contact" title="Contact" intro="Have an idea, an opportunity or a question? Send a message.">
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="glass space-y-4 p-6">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-200 hover:text-electric"><Mail size={20} />{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-200 hover:text-electric"><Github size={20} />github.com/pgrtech09</a>
          {profile.linkedin
            ? <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-200 hover:text-electric"><Linkedin size={20} />LinkedIn</a>
            : <span className="flex items-center gap-3 text-slate-500"><Linkedin size={20} />LinkedIn (add link in src/data.js)</span>}
        </div>
        <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">{input('name', 'Name')}{input('email', 'Email', 'email')}</div>
          {input('subject', 'Subject')}
          {input('message', 'Message')}
          <button type="submit" className="btn-primary"><Send size={18} />Send message</button>
          {sent && <p role="status" className="flex items-center gap-2 text-sm text-emerald-400"><CheckCircle2 size={16} />Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </Section>
  )
}
