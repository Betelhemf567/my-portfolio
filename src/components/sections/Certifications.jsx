import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiAward, FiExternalLink, FiCalendar } from 'react-icons/fi'
import SectionHeader from '../ui/SectionHeader'
import SectionReveal from '../ui/SectionReveal'
import { certifications, personal } from '../../data/portfolio'

const categories = ['All', ...new Set(certifications.map(c => c.category))]

function CertificationCard({ cert }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-2xl p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="flex items-start gap-4 mb-5">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${cert.color}18`, color: cert.color }}
          aria-hidden="true"
        >
          <FiAward size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="font-body font-semibold text-base leading-snug mb-1" style={{ color: 'var(--text)' }}>
            {cert.title}
          </h3>
          <p className="font-body text-sm text-muted">{cert.issuer}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
          <FiCalendar size={12} aria-hidden="true" />
          Issued {cert.date}
        </span>
        {cert.credentialUrl ? (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium hover:underline"
            style={{ color: 'var(--accent)' }}
            aria-label={`Verify credential: ${cert.title}`}
          >
            Verify credential <FiExternalLink size={12} aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-xs text-muted">Certificate on request</span>
        )}
      </div>
    </motion.article>
  )
}

export default function Certifications() {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? certifications : certifications.filter(c => c.category === active)
  const verifiable = certifications.filter(c => c.credentialUrl).length

  return (
    <section id="certifications" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <SectionHeader
          label="Certifications"
          title="Licenses & certifications"
          subtitle="Professional training in product, UX, data and cloud alongside my engineering degree. Each linked credential can be checked with its issuer."
        />

        <SectionReveal className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Filter certifications by category">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className="px-5 py-2 rounded-full font-mono text-xs font-medium tracking-wide transition-all duration-200"
                style={
                  active === cat
                    ? { background: 'var(--accent)', color: '#fff', boxShadow: '0 4px 16px rgba(232,133,90,0.35)' }
                    : { background: 'var(--bg)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-muted">
            {certifications.length} certifications · {verifiable} verifiable online
          </p>
        </SectionReveal>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {shown.map(cert => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </AnimatePresence>
        </motion.div>

        <SectionReveal className="mt-10 text-center">
          <a
            href={`${personal.socialLinks.linkedin}/details/certifications/`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost inline-flex items-center gap-2 text-sm"
          >
            See them on LinkedIn <FiExternalLink size={14} aria-hidden="true" />
          </a>
        </SectionReveal>
      </div>
    </section>
  )
}
