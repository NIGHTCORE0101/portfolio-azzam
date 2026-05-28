import { useState } from 'react'
import { projects, filters } from '../data/projects'
import { useReveal } from '../hooks/useReveal'

function ProjectCard({ project, onOpen }) {
  const ref = useReveal()
  return (
    <div className="project-card reveal" ref={ref} onClick={() => onOpen(project)}>
      <div className="card-img">
        {project.thumb
          ? <img src={project.thumb} alt={project.title} />
          : <div className="img-placeholder dark"><span>{project.title}</span></div>
        }
        <div className="card-overlay">
          <span className="card-tag">{project.tags[0]}</span>
          <button
            className="card-view"
            onClick={(e) => { e.stopPropagation(); onOpen(project) }}
          >
            View Project
          </button>
        </div>
      </div>
      <div className="card-info">
        <h3>{project.title}</h3>
        <p>{project.role}</p>
      </div>
    </div>
  )
}

export default function Work({ onOpen }) {
  const [active, setActive] = useState('all')
  const label = useReveal()
  const h2 = useReveal()
  const filterRef = useReveal()

  const visible = projects.filter(p =>
    active === 'all' || p.category.includes(active)
  )

  return (
    <section className="work" id="work">
      <div className="container">
        <p className="section-label reveal" ref={label}>Work</p>
        <h2 className="reveal" ref={h2}>Selected Projects</h2>

        <div className="filters reveal" ref={filterRef}>
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map(p => (
            <ProjectCard key={p.id} project={p} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}
