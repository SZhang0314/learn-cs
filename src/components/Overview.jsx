import { phases, typeMeta } from '../data'
import Reveal from './Reveal'

const typeAccent = { book: 'c', course: 'p', platform: 'm', tool: 'g' }

export default function Overview({ filter, setFilter }) {
  const types = Object.entries(typeMeta)

  return (
    <section className="section overview" id="overview">
      <Reveal>
        <h2 className="section-title">
          学习路线总览
          <span className="tag">// 7 steps</span>
        </h2>
      </Reveal>
      <Reveal delay={80}>
        <div className="filter">
          <span className="filter-label">资源筛选</span>
          <button
            type="button"
            className={`filter-chip ${filter === 'all' ? 'on' : ''}`}
            onClick={() => setFilter('all')}
          >
            全部
          </button>
          {types.map(([key, meta]) => (
            <button
              key={key}
              type="button"
              className={`filter-chip cc-${typeAccent[key]} ${filter === key ? 'on' : ''}`}
              onClick={() => setFilter(key)}
            >
              {meta.label}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="phases">
        {phases.map((p, i) => (
          <a key={p.step} href={`#stage-${p.step}`} className={`phase ph-${i % 3}`}>
            <span className="phase-step">{p.step}</span>
            <span className="phase-title">{p.title}</span>
            <span className="phase-tagline">{p.tagline}</span>
            <span className="phase-arrow">→</span>
          </a>
        ))}
      </div>
    </section>
  )
}