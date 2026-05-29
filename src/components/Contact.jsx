import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const links = [
  { icon: '✉', label: 'Email', value: 'azzamswafi2024@gmail.com', href: 'mailto:azzamswafi2024@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'Azzam Shalahuddin Wafi', href: 'https://www.linkedin.com/in/azzam-shalahuddin-wafi-ba2248329/' },
  { icon: '⌥', label: 'GitHub', value: 'NIGHTCORE0101', href: 'https://github.com/NIGHTCORE0101' },
  { icon: '↓', label: 'Resume / CV', value: 'Download PDF', href: '/CV-Azzam-Shalahuddin-Wafi.pdf', download: 'CV-Azzam-Shalahuddin-Wafi.pdf', highlight: true },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const label = useReveal()
  const h2 = useReveal()
  const sub = useReveal()
  const formRef = useReveal()
  const linksRef = useReveal()

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      e.target.reset()
      setTimeout(() => setSent(false), 4000)
    }, 1200)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <p className="section-label reveal" ref={label}>Contact</p>
        <h2 className="reveal" ref={h2}>Let's Connect</h2>
        <p className="contact-sub reveal" ref={sub}>
          Terbuka untuk kolaborasi proyek, diskusi game dev, atau sekadar ngobrol soal 3D art. Kirim pesan atau hubungi langsung.
        </p>

        <div className="contact-grid">
          <form className="contact-form reveal" ref={formRef} onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" name="name" placeholder="Nama Kamu" required />
              <input type="email" name="email" placeholder="Alamat Email" required />
            </div>
            <input type="text" name="subject" placeholder="Subjek" />
            <textarea name="message" rows={5} placeholder="Ceritakan proyekmu..." required />
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Mengirim...' : 'Kirim Pesan'}
            </button>
            {sent && <p className="form-success">Pesan terkirim. Saya akan segera membalas!</p>}
          </form>

          <div className="contact-links reveal" ref={linksRef}>
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className={`contact-link${l.highlight ? ' resume-dl' : ''}`}
                target={l.download ? undefined : '_blank'}
                rel="noreferrer"
                download={l.download || undefined}
              >
                <span className="link-icon">{l.icon}</span>
                <div>
                  <strong>{l.label}</strong>
                  <span>{l.value}</span>
                </div>
              </a>
            ))}

            <div className="school-badge">
              <span>🏫</span>
              <div>
                <strong>SMK Wikrama Bogor</strong>
                <span>Rekayasa Perangkat Lunak</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
