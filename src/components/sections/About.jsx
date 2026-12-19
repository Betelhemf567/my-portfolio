import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiHeart, FiTarget, FiZap } from 'react-icons/fi'
import SectionHeader from '../ui/SectionHeader'
import SectionReveal from '../ui/SectionReveal'
import { personal, projects } from '../../data/portfolio'

const highlights = [
  {
    icon: FiTarget,
    label: 'Product thinking',
    desc: 'I start from the decision a user has to make, then build the smallest product that improves it.',
  },
  {
    icon: FiCode,
    label: 'Full-stack delivery',
    desc: 'Data model, API, interface, tests and deployment: I take projects from idea to a working release.',
  },
  {
    icon: FiZap,
    label: 'Practical AI',
    desc: 'I use AI where it changes the outcome, with a fallback, and label which engine produced each result.',
  },
  {
    icon: FiHeart,
    label: 'People in control',
    desc: 'Rules are explicit, results are explained and people make the final call, backed by my UX training.',
  },
]

// Every number here should be one you can back up in an interview.
const stats = [
  { value: String(projects.length), label: 'Projects on this site' },
  { value: '3', label: 'Full-stack products' },
  { value: '64', label: 'Automated tests' },
  { value: '35%+', label: 'Less driving (Routewise)' },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <SectionHeader
          label="About Me"
          title="The developer behind the code"
          subtitle="A little bit about who I am, what drives me, and where I'm headed."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image placeholder + stats */}
          <SectionReveal direction="right">
            <div className="relative">
              {/* Photo card */}
              <div
                className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0"
                style={{ background: 'var(--bg)', boxShadow: 'var(--shadow-lg)' }}
              >
                {/* Avatar: photo when set, otherwise the initial */}
                <div className="absolute inset-0 flex items-center justify-center pb-20">
                  {personal.photo ? (
                    <div
                      className="w-48 h-48 rounded-full p-1.5"
                      style={{ background: 'linear-gradient(135deg, var(--accent), #F4B28A)' }}
                    >
                      <img
                        src={personal.photo}
                        alt={`Portrait of ${personal.name}`}
                        width={200}
                        height={200}
                        loading="lazy"
                        className="w-full h-full rounded-full object-cover"
                        style={{ border: '4px solid var(--bg)' }}
                      />
                    </div>
                  ) : (
                    <div
                      className="w-40 h-40 rounded-full flex items-center justify-center font-display text-7xl font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent), #F4B28A)' }}
                    >
                      {personal.firstName[0]}
                    </div>
                  )}
                </div>

                {/* Decorative label */}
                <div
                  className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4"
                >
                  <p className="font-mono text-xs text-muted mb-1">Based in</p>
                  <p className="font-body font-semibold" style={{ color: 'var(--text)' }}>
                    {personal.location}
                  </p>
                </div>
              </div>

            </div>
          </SectionReveal>

          {/* Right: Bio + highlights */}
          <SectionReveal direction="left">
            <div>
              <p className="font-body text-base leading-relaxed mb-6 text-muted">
                {personal.bio}
              </p>
              <p className="font-body text-base leading-relaxed mb-10 text-muted">
                {personal.bioLong.split('\n\n')[1]?.trim() || ''}
              </p>

              {/* Highlights grid */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {highlights.map(({ icon: Icon, label, desc }, i) => (
                  <SectionReveal key={label} delay={i * 0.1}>
                    <div
                      className="glass-card rounded-2xl p-4 hover:scale-[1.02] transition-transform duration-200"
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                        style={{ background: 'rgba(232,133,90,0.12)', color: 'var(--accent)' }}
                      >
                        <Icon size={18} />
                      </div>
                      <p className="font-body font-semibold text-sm mb-1" style={{ color: 'var(--text)' }}>
                        {label}
                      </p>
                      <p className="font-body text-xs text-muted leading-relaxed">{desc}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>

              {/* Stats row */}
              <div
                ref={ref}
                className="grid grid-cols-4 gap-4 pt-8 border-t"
                style={{ borderColor: 'var(--border)' }}
              >
                {stats.map(({ value, label }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="text-center"
                  >
                    <p className="font-display text-2xl md:text-3xl font-bold text-gradient">{value}</p>
                    <p className="font-mono text-[10px] text-muted mt-1 leading-tight">{label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
