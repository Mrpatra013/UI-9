import { motion } from 'motion/react'
import { Globe, ShieldCheck, Zap, PieChart } from 'lucide-react'
import { rise, viewport, EASE } from './motion'
import './Features.css'

const FEATURES = [
  {
    icon: Globe,
    title: 'Borderless by default',
    body: 'Spend in 150+ currencies at the real interbank rate. No conversion fee, no weekend markup, no surprise line on the statement.',
    meta: '150+ currencies',
  },
  {
    icon: Zap,
    title: 'Settles instantly',
    body: 'Every tap clears in under 400ms and lands in your ledger before the receipt prints. Balances are never a guess.',
    meta: '<400ms clearing',
  },
  {
    icon: ShieldCheck,
    title: 'Freeze in one tap',
    body: 'Card numbers rotate on demand and a single tap locks the card everywhere. Suspicious charges are held, not refunded later.',
    meta: 'Adaptive fraud hold',
  },
  {
    icon: PieChart,
    title: 'Reads your spending',
    body: 'On-device models categorise as you go and surface the subscription you forgot about, before it renews again.',
    meta: 'On-device models',
  },
]

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="section-inner">
        <motion.div className="section-head" {...rise()}>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Features</span>
          </div>

          <h2 className="section-title">
            Built for the way
            <br />
            you actually spend.
          </h2>

          <p className="section-lead">
            One account, one card, one balance that behaves the same in every
            country you land in.
          </p>
        </motion.div>

        <div className="feature-grid">
          {FEATURES.map(({ icon: Icon, title, body, meta }, i) => (
            <motion.article
              className="feature-card"
              key={title}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: EASE }}
            >
              <span className="feature-icon">
                <Icon size={16} strokeWidth={1.5} color="#ffffff" />
              </span>

              <h3 className="feature-title">{title}</h3>
              <p className="feature-body">{body}</p>

              <span className="feature-meta">{meta}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
