import { useEffect, useState } from 'react'
import { phases } from '../data'

const links = [
  { id: 'overview', label: 'overview' },
  ...phases.map((p) => ({ id: `stage-${p.step}`, label: p.step })),
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('overview')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      let cur = 'overview'
      for (const l of links) {
        const el = document.getElementById(l.id)
        if (el && el.offsetTop <= window.scrollY + 140) cur = l.id
      }
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-code">cs</span>/roadmap
        </a>
        <div className="nav-links">
          <a href="#overview" className={active === 'overview' || active === 'top' ? 'active' : ''}>
            <span className="nav-prefix">#</span>overview
          </a>
          {phases.map((p) => (
            <a
              key={p.step}
              href={`#stage-${p.step}`}
              className={`step-link ${active === `stage-${p.step}` ? 'active' : ''}`}
            >
              {p.step}
            </a>
          ))}
        </div>
        <button
          type="button"
          className={`burger ${open ? 'open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="菜单"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        <a href="#overview" onClick={() => setOpen(false)}>
          <span className="nav-prefix">#</span>overview
        </a>
        {phases.map((p) => (
          <a key={p.step} href={`#stage-${p.step}`} onClick={() => setOpen(false)}>
            <span className="nav-prefix">{p.step}</span>
            {p.title}
          </a>
        ))}
      </div>
    </>
  )
}