export const EASE = [0.16, 1, 0.3, 1]

export const viewport = { once: true, margin: '-80px' }

export const rise = (delay = 0) => ({
  initial: { y: 24, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport,
  transition: { duration: 0.8, delay, ease: EASE },
})
