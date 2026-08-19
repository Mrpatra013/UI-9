import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { EASE } from './motion'
import './Hero.css'

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'

function LogoMark() {
  return (
    <svg
      className="logo-mark"
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <g transform="rotate(-35 13 13)">
        <rect x="3" y="6.5" width="20" height="5.5" rx="2.75" fill="#000000" />
        <rect x="3" y="14" width="20" height="5.5" rx="2.75" fill="#000000" />
      </g>
    </svg>
  )
}

function DotGridIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <circle cx="3.5" cy="3.5" r="1.6" fill="#ffffff" />
      <circle cx="8.5" cy="3.5" r="1.6" fill="#ffffff" />
      <circle cx="3.5" cy="8.5" r="1.6" fill="#ffffff" />
      <circle cx="8.5" cy="8.5" r="1.6" fill="#ffffff" />
    </svg>
  )
}

export default function Hero() {
  return (
    <div className="hero">
      <motion.nav
        className="navbar"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="nav-left">
          <div className="brand">
            <LogoMark />
            <span className="brand-name">NeuralKinetics</span>
          </div>

          <button className="menu-button" type="button">
            <span className="menu-icon">
              <Plus size={12} strokeWidth={3} color="#000000" />
            </span>
            <span className="menu-label">Menu</span>
          </button>

          <div className="tags-pill">
            <span className="tags-pill-item">Advanced Bionics</span>
            <span className="tags-pill-item">Cognitive AI</span>
          </div>
        </div>

        <div className="nav-right">
          <div className="right-pill">
            <button className="right-pill-button" type="button">
              <DotGridIcon />
            </button>
            <span className="right-pill-label">Adaptive Systems</span>
          </div>
        </div>
      </motion.nav>

      <motion.div
        className="video-layer"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <div className="video-wrapper">
          <video
            className="hero-video"
            src={VIDEO_SRC}
            autoPlay
            muted
            playsInline
            loop
          />
        </div>
      </motion.div>

      <motion.footer
        className="footer"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
      >
        <div className="footer-inner">
          <div className="footer-left">
            <motion.div
              className="subtitle"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            >
              <span className="subtitle-dot" />
              <span className="subtitle-text">Best digital banking card 2026</span>
            </motion.div>

            <motion.h1
              className="heading"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            >
              One Card, Zero
              <br />
              Limits. Worldwide.
            </motion.h1>

            <motion.div
              className="cta-row"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: EASE }}
            >
              <a className="btn btn-primary" href="#features">
                See Features
              </a>
              <a className="btn btn-ghost" href="#how-it-works">
                How It Works
              </a>
            </motion.div>
          </div>

          <div className="footer-right">
            <span className="tag">Neuromorphic</span>
            <span className="tag">AGI</span>
            <span className="tag">Cybernetics</span>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
