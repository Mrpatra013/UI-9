import { motion } from 'motion/react'
import { rise, viewport, EASE } from './motion'
import './HowItWorks.css'

const STEPS = [
  {
    n: '01',
    title: 'Open in four minutes',
    body: 'Scan an ID, take one photo and pick a plan. No branch visit, no paperwork posted to an address you moved out of.',
  },
  {
    n: '02',
    title: 'Move your balance',
    body: 'Link an existing account and pull funds across instantly. Standing orders and direct debits come with it.',
  },
  {
    n: '03',
    title: 'Tap anywhere',
    body: 'Add the card to your wallet before the physical one arrives, then spend at the interbank rate from the first transaction.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section section-invert how" id="how-it-works">
      <div className="section-inner how-inner">
        <motion.div className="section-head" {...rise()}>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>How it works</span>
          </div>

          <h2 className="section-title">
            Three steps between
            <br />
            you and the card.
          </h2>
        </motion.div>

        <ol className="step-list">
          {STEPS.map(({ n, title, body }, i) => (
            <motion.li
              className="step"
              key={n}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.7, delay: 0.1 * i, ease: EASE }}
            >
              <span className="step-number">{n}</span>

              <div className="step-copy">
                <h3 className="step-title">{title}</h3>
                <p className="step-body">{body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
