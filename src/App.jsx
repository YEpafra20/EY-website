import { useState } from 'react'
import DotWave from './DotWave'
import './App.css'

const navigationItems = ['Home', 'About', 'Gallery', 'Blog', 'Pages', 'Contact']
const walkingAnimationUrl = `${import.meta.env.BASE_URL}walking-avatar-transparent.webp`

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Yeddula Epafra home">
      <svg viewBox="0 0 56 48" aria-hidden="true">
        <defs>
          <linearGradient id="brand-shine" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#77777d" />
          </linearGradient>
        </defs>
        <path d="M6 22c9 1 19 7 24 15l1 8c-8-6-17-9-25-13z" fill="#45454b" />
        <path d="M6 17c10 2 20 8 25 16v9c-8-6-17-9-25-13z" fill="url(#brand-shine)" />
        <path d="M14 5c4 8 11 14 20 19 5 3 8 7 9 12-10-4-20-9-27-15-5-5-6-10-2-16z" fill="#9c1dde" />
        <path d="M22 4c8 6 17 8 26 9 5 1 7 4 7 9v9c-7-4-16-3-24-7-8-5-12-11-9-20z" fill="#dc29f5" />
      </svg>
    </a>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" />
      <path d="M1.8 10h16.4M10 1.5c2.4 2.3 3.5 5.1 3.5 8.5s-1.1 6.2-3.5 8.5C7.6 16.2 6.5 13.4 6.5 10S7.6 3.8 10 1.5Z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m15.6 15.6 4.1 4.1" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [wavePaused, setWavePaused] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationItems.map((item, index) =>
            index < 2 ? (
              <a
                key={item}
                className={index === 0 ? 'is-current' : ''}
                href={index === 0 ? '#home' : '#about'}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ) : (
              <span className="nav-label" key={item}>
                {item}
              </span>
            ),
          )}
        </nav>
        <div className="header-tools">
          <span className="search-mark" aria-hidden="true">
            <SearchIcon />
          </span>
          <span className="region">
            <span className="globe">
              <GlobeIcon />
            </span>
            India
            <span className="chevron" aria-hidden="true" />
          </span>
        </div>
      </header>

      <div className="accent-divider" aria-hidden="true" />

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <DotWave paused={wavePaused} />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <img
              className="walking-person"
              src={walkingAnimationUrl}
              alt=""
              aria-hidden="true"
            />
            <div className="hero-copy" id="about">
              <h1 id="hero-title">B.Tech Graduate | Aspiring Software Engineer</h1>
              <h2>Turning Knowledge into Innovation</h2>
              <p className="hero-description">
                A recent Bachelor of Technology graduate in Electronics &amp;
                Communication Engineering, passionate about software development,
                cloud computing, and emerging technologies. I enjoy transforming
                ideas into practical solutions, continuously learning, and building
                meaningful digital experiences.
              </p>
              <a className="journey-link" href="#about">
                Explore My Journey
                <span className="journey-arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="m6 3 5 5-5 5" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
          <button
            className="wave-toggle"
            type="button"
            aria-label={wavePaused ? 'Resume background animation' : 'Pause background animation'}
            aria-pressed={wavePaused}
            onClick={() => setWavePaused((paused) => !paused)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {wavePaused ? (
                <path d="M6 3.5v13l10-6.5z" />
              ) : (
                <>
                  <rect x="3" y="2" width="5" height="16" rx="0.5" />
                  <rect x="12" y="2" width="5" height="16" rx="0.5" />
                </>
              )}
            </svg>
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
