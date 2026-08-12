import { site } from '../data'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <Reveal>
        <span className="status">
          <span className="dot" />
          {site.tag}
        </span>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="hero-title">
          <span className="grad">{site.title}</span>
          <span className="hero-en">{site.en}</span>
        </h1>
      </Reveal>
      <Reveal delay={200}>
        <p className="hero-desc">{site.desc}</p>
      </Reveal>
      <Reveal delay={350}>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#overview">
            开始学习 ↓
          </a>
          <a className="btn btn-ghost" href="#stage-05">
            直接看进阶方向
          </a>
        </div>
      </Reveal>
    </header>
  )
}