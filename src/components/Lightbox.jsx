import { useEffect } from 'react'

export default function Lightbox({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className={`lightbox open`} role="dialog" aria-modal="true" aria-label="Project details">
      <div className="lightbox-backdrop" onClick={onClose} />
      <div className="lightbox-panel">
        <button className="lightbox-close" onClick={onClose} aria-label="Close">&times;</button>
        <div className="lightbox-content">
          <div className="lightbox-img">
            {project.thumb
              ? <img src={project.thumb} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <span>Project Preview</span>
            }
          </div>
          <div className="lightbox-meta">
            {project.tags.map(t => <span key={t} className="lightbox-tag">{t}</span>)}
            <span className="lightbox-tag">{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="lightbox-role">{project.role}</p>
          <p>{project.description}</p>
        </div>
      </div>
    </div>
  )
}
