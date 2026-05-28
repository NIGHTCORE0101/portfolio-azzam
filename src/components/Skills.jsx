import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

const skillGroups = [
  {
    title: 'Software & Engines',
    skills: [
      { name: 'Blender', level: 85 },
      { name: 'Unity', level: 72 },
      { name: 'Unreal Engine 5', level: 65 },
    ],
  },
  {
    title: 'Core Competencies',
    skills: [
      { name: '3D Modeling', level: 85 },
      { name: 'UV Mapping', level: 78 },
      { name: 'Texturing', level: 80 },
      { name: 'Viewport Shading', level: 75 },
      { name: 'Asset Optimization', level: 70 },
    ],
  },
]

function SkillGroup({ group }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          el.querySelectorAll('.skill-fill').forEach(bar => bar.classList.add('animated'))
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="skill-group reveal" ref={ref}>
      <h4>{group.title}</h4>
      <ul>
        {group.skills.map(s => (
          <li key={s.name}>
            <span className="skill-name">
              {s.name}
              <span className="skill-pct">{s.level}%</span>
            </span>
            <div className="skill-bar">
              <div className="skill-fill" style={{ '--w': `${s.level}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  const label = useReveal()
  const h2 = useReveal()

  return (
    <section className="skills" id="skills">
      <div className="container">
        <p className="section-label reveal" ref={label}>Skills & Tools</p>
        <h2 className="reveal" ref={h2}>What I work with</h2>
        <div className="skills-grid">
          {skillGroups.map(g => <SkillGroup key={g.title} group={g} />)}
        </div>
      </div>
    </section>
  )
}
