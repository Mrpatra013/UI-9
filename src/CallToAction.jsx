import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { rise, viewport, EASE } from './motion'
import './CallToAction.css'

const STATS = [
  { value: '2.4M', label: 'Cards issued' },
  { value: '150+', label: 'Currencies' },
  { value: '0%', label: 'FX markup' },
  { value: '4 min', label: 'To open' },
]

const LINK_GROUPS = [
  { title: 'Product', links: ['Card', 'Accounts', 'Transfers', 'Pricing'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { title: 'Legal', links: ['Terms', 'Privacy', 'Security', 'Licences'] },
]

export default function CallToAction() {
  return (
    <section className="section cta-section" id="get-started">
      <div className="section-inner">
        <div className="stat-row">
          {STATS.map(({ value, label }, i) => (
            <motion.div
              className="stat"
              key={label}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.7, delay: 0.07 * i, ease: EASE }}
            >
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </motion.div>
          ))}
        </div>

        <motion.div className="cta-panel" {...rise(0.05)}>
          <div className="cta-panel-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>Get started</span>
            </div>

            <h2 className="cta-heading">
              Your money, without
              <br />
              the borders.
            </h2>
          </div>

          <div className="cta-panel-actions">
            <button className="btn-invert-primary" type="button">
              Open an account
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </button>
            <button className="btn-invert-ghost" type="button">
              Talk to sales
            </button>
          </div>
        </motion.div>

        <motion.div className="site-footer" {...rise(0.1)}>
          <div className="site-footer-brand">
            <span className="site-footer-name">NeuralKinetics</span>
            <p className="site-footer-note">
              Adaptive banking infrastructure. Issued under licence, deposits
              protected to the statutory limit.
            </p>
          </div>

          <div className="site-footer-links">
            {LINK_GROUPS.map(({ title, links }) => (
              <div className="link-group" key={title}>
                <span className="link-group-title">{title}</span>
                {links.map((link) => (
                  <a className="footer-link" href="#get-started" key={link}>
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="site-footer-base">
          <span>© 2026 NeuralKinetics</span>
          <span>All systems operational</span>
        </div>
      </div>
    </section>
  )
}
