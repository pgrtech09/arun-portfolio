import { motion } from 'framer-motion'

export default function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto max-w-6xl px-5 py-20 sm:py-24 ${className}`}>
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5 }}>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-slate-400">{intro}</p>}
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  )
}
