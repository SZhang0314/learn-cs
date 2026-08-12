import { typeMeta } from '../data'
import Reveal from './Reveal'

const typeAccent = { book: 'c', course: 'p', platform: 'm', tool: 'g' }
const phaseAccent = ['p0', 'p1', 'p2']

export default function Stage({ stage, filter, index }) {
  const resources = filter === 'all' ? stage.resources : stage.resources.filter((r) => r.type === filter)

  return (
    <section className={`stage ph-${phaseAccent[index % 3]}`} id={`stage-${stage.step}`}>
      <Reveal>
        <div className="stage-grid">
          <div className="stage-info">
            <div className="stage-step">
              <span className="stage-num">{stage.step}</span>
              <span className="stage-line" />
            </div>
            <h2 className="stage-title">{stage.title}</h2>
            <p className="stage-desc">{stage.desc}</p>
            <div className="stage-milestone">
              <span className="ms-label">里程碑</span>
              <p>{stage.milestone}</p>
            </div>
            <div className="stage-tips">
              <span className="ms-label tips-label">建议</span>
              <ul>
                {stage.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="stage-res">
            {resources.length === 0 && (
              <div className="res-empty">没有符合条件的资源，切换筛选看看。</div>
            )}
            {resources.map((r, i) => (
              <a
                key={r.name}
                className={`res-card rc-${typeAccent[r.type]} ${r.url ? 'is-link' : 'is-book'}`}
                href={r.url}
                target="_blank"
                rel="noreferrer"
              >
                <div className="res-head">
                  <span className={`res-type rc-${typeAccent[r.type]}`}>{typeMeta[r.type].label}</span>
                  <span className="res-arrow">{r.url ? '↗' : '·'}</span>
                </div>
                <h3 className="res-name">{r.name}</h3>
                <p className="res-desc">{r.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}