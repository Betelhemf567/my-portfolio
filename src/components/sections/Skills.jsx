import { motion } from 'framer-motion'
import { FiCode, FiLayout, FiServer, FiCpu, FiDatabase, FiCompass } from 'react-icons/fi'
import SectionHeader from '../ui/SectionHeader'
import SectionReveal from '../ui/SectionReveal'
import { skills } from '../../data/portfolio'

const icons = { code: FiCode, layout: FiLayout, server: FiServer, cpu: FiCpu, database: FiDatabase, compass: FiCompass }

function SkillGroup({ group, icon, items, usedIn, index }) {
  const Icon = icons[icon] || FiCode
  return (
    <SectionReveal delay={index * 0.06}>
      <motion.div
        whileHover={{ y: -4 }}
        className="glass-card rounded-2xl p-6 h-full flex flex-col"
      >
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(232,133,90,0.12)', color: 'var(--accent)' }}
            aria-hidden="true"
          >
            <Icon size={18} />
          </div>
          <h3 className="font-display font-semibold text-lg" style={{ color: 'var(--text)' }}>{group}</h3>
        </div>

        <ul className="flex flex-wrap gap-2 mb-5">
          {items.map(item => (
            <li
              key={item}
              className="px-3 py-1.5 rounded-lg font-body text-sm"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text)', border: '1px solid var(--border)' }}
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-auto font-mono text-xs text-muted leading-relaxed">
          <span style={{ color: 'var(--accent)' }}>Used in:</span> {usedIn}
        </p>
      </motion.div>
    </SectionReveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding" style={{ background: 'var(--bg)' }}>
      <div className="section-container">
        <SectionHeader
          label="Skills"
          title="My technical toolkit"
          subtitle="The languages, frameworks and methods I've used to ship the projects on this site, grouped by what they're for."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <SkillGroup key={s.group} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
