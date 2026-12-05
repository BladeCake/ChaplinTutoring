import { useEffect, useRef, useState } from 'react'
import megan from './assets/megan.jpg'
import './App.css'

const PHONE_DISPLAY = '076 788 2236'
const PHONE_INTL = '27767882236'
const EMAIL = 'mrmchaplin@gmail.com'
const YEAR = new Date().getFullYear()

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- little effects ---------- */

// Fades/slides any [data-reveal] element in as it scrolls into view.
function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Pink progress bar across the top of the page.
function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-progress" ref={bar} aria-hidden="true" />
}

const CONFETTI_COLORS = ['#e0337a', '#f8e27e', '#c6dc4a', '#f9d6c6', '#3b2a5c', '#fbd3dc']

function burstConfetti(x, y) {
  if (prefersReducedMotion()) return
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('span')
    p.className = 'confetti'
    const angle = Math.random() * Math.PI * 2
    const dist = 60 + Math.random() * 110
    p.style.left = `${x}px`
    p.style.top = `${y}px`
    p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length]
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`)
    p.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`)
    p.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`)
    if (i % 3 === 0) p.style.borderRadius = '50%'
    document.body.appendChild(p)
    p.addEventListener('animationend', () => p.remove())
  }
}

// Each letter bounces in, and hops when you hover it.
function BouncyText({ text, delay = 0 }) {
  let n = 0
  return (
    <span className="bouncy" aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <span className="bouncy-word" key={wi} aria-hidden="true">
          {[...word].map((ch, ci) => (
            <span
              className="bouncy-letter"
              key={ci}
              style={{ '--i': n++, '--d': `${delay}ms` }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

function CountUp({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      if (prefersReducedMotion()) return setValue(to)
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1)
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

/* ---------- doodles ---------- */

const Star = (props) => (
  <svg viewBox="0 0 40 40" {...props}>
    <path
      d="M20 3l4.6 10.4L36 15l-8.6 7.6L30 34l-10-6-10 6 2.6-11.4L4 15l11.4-1.6z"
      fill="currentColor"
      stroke="#2e2a4f"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
)

const Squiggle = (props) => (
  <svg viewBox="0 0 120 30" {...props}>
    <path
      d="M4 18c12-14 22-14 30 0s18 14 26 0 18-14 26 0 18 14 30 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
)

const BookDoodle = (props) => (
  <svg viewBox="0 0 120 90" {...props}>
    <path d="M60 18C44 6 22 6 8 12v64c14-6 36-6 52 6z" fill="#fff" stroke="#2e2a4f" strokeWidth="3" strokeLinejoin="round" />
    <path d="M60 18c16-12 38-12 52-6v64c-14-6-36-6-52 6z" fill="#f8e27e" stroke="#2e2a4f" strokeWidth="3" strokeLinejoin="round" />
    <path d="M18 28c10-3 22-2 32 3M18 40c10-3 22-2 32 3M18 52c10-3 22-2 32 3" stroke="#e0337a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M70 31c10-5 22-6 32-3M70 43c10-5 22-6 32-3M70 55c10-5 22-6 32-3" stroke="#2e2a4f" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".5" />
  </svg>
)

const Pencil = (props) => (
  <svg viewBox="0 0 100 30" {...props}>
    <rect x="18" y="6" width="64" height="18" rx="2" fill="#c6dc4a" stroke="#2e2a4f" strokeWidth="3" />
    <rect x="6" y="6" width="14" height="18" rx="4" fill="#fbd3dc" stroke="#2e2a4f" strokeWidth="3" />
    <path d="M82 6l14 9-14 9z" fill="#f9d6c6" stroke="#2e2a4f" strokeWidth="3" strokeLinejoin="round" />
    <path d="M91 12l5 3-5 3z" fill="#2e2a4f" />
  </svg>
)


/* ---------- icons (SVG, so they look the same on every device) ---------- */

const ICON_PATHS = {
  book: 'M4 5c3-1.5 6-1.5 8 .5 2-2 5-2 8-.5v14c-3-1.5-6-1.5-8 .5-2-2-5-2-8-.5zM12 5.5v14',
  game: 'M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6h-6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4zM7 11v3M5.5 12.5h3M16 11.5h.01M18 13.5h.01',
  paw: 'M12 13c-3 0-5 3-5 5 0 1.5 1.5 2 2.5 1.5S11 19 12 19s1.5.5 2.5 1 2.5 0 2.5-1.5c0-2-2-5-5-5zM6.5 11.5a1.8 2.2 0 1 0 0-.01M17.5 11.5a1.8 2.2 0 1 0 0-.01M9.5 7a1.8 2.2 0 1 0 0-.01M14.5 7a1.8 2.2 0 1 0 0-.01',
  film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4',
  paper: 'M7 3h7l4 4v14H7zM14 3v4h4M10 11h5M10 14h5M10 17h3',
  pen: 'M15.5 4.5l4 4L9 19l-5 1 1-5zM13.5 6.5l4 4',
  chat: 'M4 5h16v11H10l-4 4v-4H4zM8 9.5h8M8 12.5h5',
  phone: 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A16 16 0 0 1 3 6a3 3 0 0 1 3-3z',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  wave: 'M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-12.5 4.3L2.6 15a1.5 1.5 0 0 1 2.3-1.9L8 15',
}

function Icon({ name, className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={ICON_PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ---------- content ---------- */

const MARQUEE = [
  'Past papers',
  'Essay writing',
  'Comprehension',
  'Directed writing',
  'Grammar & style',
  'Exam technique',
  'Literature',
  'Confidence',
]

const INTERESTS = [
  { label: 'Literature', icon: 'book' },
  { label: 'Video games', icon: 'game' },
  { label: 'Animals', icon: 'paw' },
  { label: 'Films', icon: 'film' },
]

const HELP = [
  {
    icon: 'paper',
    title: 'Past papers',
    text: 'We work through real exam papers together so nothing on the day feels unfamiliar.',
  },
  {
    icon: 'pen',
    title: 'Essay writing',
    text: 'Planning, structure and argument — turning good ideas into essays examiners love.',
  },
  {
    icon: 'chat',
    title: 'Better language',
    text: 'Vocabulary, grammar and style, built up steadily until it feels natural.',
  },
]

const QUALS = [
  { when: '2022', title: 'A* — IGCSE Literature', note: 'Matriculated with top marks' },
  { when: '2022', title: 'A — AS Level English Language', note: 'The exact course I tutor' },
  { when: '2023–2025', title: 'Bachelor’s degree, BA (Law)', note: 'Close reading & argument, daily' },
  { when: 'Present', title: 'Honours in English Literature', note: 'Currently studying' },
]

/* ---------- page ---------- */

export default function App() {
  useRevealOnScroll()
  const [copied, setCopied] = useState(false)

  const copyEmail = async (e) => {
    burstConfetti(e.clientX, e.clientY)
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      <ScrollProgress />

      <header className="nav">
        <a href="#top" className="logo">
          <span className="logo-blob">C</span> Chaplin Tutoring
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#help">How I help</a>
          <a href="#quals">Qualifications</a>
          <a href="#contact" className="btn btn-small">Book<span className="hide-sm"> a lesson</span></a>
        </nav>
      </header>

      <main id="top">
        {/* ---------------- HERO ---------------- */}
        <section className="hero">
          <Star className="doodle star s1" />
          <Star className="doodle star s2" />
          <Squiggle className="doodle squiggle q1" />
          <Pencil className="doodle pencil" />

          <div className="hero-copy">
            <p className="eyebrow">Hi, I’m Megan <Icon name="wave" className="icon wave" /></p>
            <h1>
              <BouncyText text="IGCSE / AS Level" />
              <br />
              <BouncyText text="English Language" delay={250} />
              <br />
              <span className="h1-small">
                <BouncyText text="Tutor" delay={500} />
              </span>
            </h1>
            <p className="lede">
              Friendly, focused online lessons that turn exam stress into
              distinctions — with someone who actually loves this stuff.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="btn">Get in touch</a>
              <a href="#help" className="btn btn-ghost">See how I help ↓</a>
            </div>
          </div>

          <div className="hero-side">
            <div className="taped-note">
              <span className="tape" />
              <p>Cape Town based</p>
              <p className="price">R300 <small>per hour</small></p>
              <p>Online</p>
            </div>
            <BookDoodle className="hero-book" />
          </div>
        </section>

        {/* ---------------- MARQUEE ---------------- */}
        <div className="marquee" aria-label="Topics covered">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} aria-hidden={i >= MARQUEE.length}>
                {m} <Star className="marquee-star" />
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- ABOUT ---------------- */}
        <section className="about section" id="about">
          <div className="photo-wrap" data-reveal>
            <div className="photo-frame">
              <img src={megan} alt="Megan Chaplin smiling" />
            </div>
          </div>

          <div className="about-copy" data-reveal>
            <h2 className="section-title">About me</h2>
            <p>
              My name is <strong>Megan Chaplin</strong>. I’m passionate about
              literature, video games, animals and films — and I bring that
              same enthusiasm to every lesson.
            </p>
            <ul className="chips">
              {INTERESTS.map((it) => (
                <li key={it.label} className="chip" tabIndex={0}>
                  <Icon name={it.icon} className="icon chip-emoji" />
                  {it.label}
                </li>
              ))}
            </ul>
            <p>
              I matriculated in 2022 with an <mark>A for AS Level English
              Language</mark> and an <mark>A* for IGCSE Literature</mark>, so I
              know these syllabuses from the student’s side of the desk.
            </p>
          </div>
        </section>

        {/* ---------------- HELP ---------------- */}
        <section className="help section" id="help">
          <div className="help-blob" data-reveal>
            <h2 className="section-title">I help with…</h2>
            <div className="help-grid">
              {HELP.map((h, i) => (
                <article className="help-card" key={h.title} style={{ '--n': i }}>
                  <span className="help-emoji"><Icon name={h.icon} /></span>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- STATS ---------------- */}
        <section className="stats section" data-reveal>
          <div className="stat">
            <span className="stat-num"><CountUp to={100} suffix="%" /></span>
            <span className="stat-label">of my students have passed</span>
          </div>
          <div className="stat">
            <span className="stat-num"><CountUp to={3} suffix="+" duration={900} /></span>
            <span className="stat-label">years of tutoring experience</span>
          </div>
          <div className="stat">
            <span className="stat-num">Most</span>
            <span className="stat-label">go on to get distinctions!</span>
          </div>
        </section>

        {/* ---------------- QUALIFICATIONS ---------------- */}
        <section className="quals section" id="quals">
          <h2 className="section-title" data-reveal>Qualifications</h2>
          <ol className="quals-list">
            {QUALS.map((q, i) => (
              <li className="qual" key={q.title} data-reveal style={{ '--n': i }}>
                <span className="qual-when">{q.when}</span>
                <h3>{q.title}</h3>
                <p>{q.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section className="contact section" id="contact">
          <BookDoodle className="contact-book" />
          <div className="contact-blob" data-reveal>
            <h2 className="contact-title">Contact details</h2>
            <p className="contact-sub">
              Drop me a message to book a lesson or ask anything at all.
            </p>
            <div className="contact-actions">
              <a className="contact-line" href={`tel:+${PHONE_INTL}`}>
                <Icon name="phone" /> {PHONE_DISPLAY}
              </a>
              <a
                className="contact-line"
                href={`https://wa.me/${PHONE_INTL}`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="chat" /> WhatsApp me
              </a>
              <button className="contact-line" onClick={copyEmail} type="button">
                <Icon name="mail" />
                {copied ? 'Copied to clipboard!' : EMAIL}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {YEAR} Chaplin Tutoring · Cape Town · Online lessons
        </p>
      </footer>
    </>
  )
}
