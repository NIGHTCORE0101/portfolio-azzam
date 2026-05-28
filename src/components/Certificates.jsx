import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import certK3 from '../assets/cert-k3.jpg'
import certAgate from '../assets/cert-agate.jpg'
import certIgdx from '../assets/cert-igdx.jpg'
import certUnity from '../assets/cert-unity.png'

const certs = [
  {
    id: 0,
    title: 'E-Learning K3',
    issuer: 'ILO — International Labour Organization',
    date: '23 Agustus 2024',
    desc: 'Menyelesaikan e-learning Keselamatan dan Kesehatan Kerja (K3) yang diselenggarakan oleh ILO bersama Kemnaker RI.',
    tag: 'K3 / Safety',
    color: 'var(--accent)',
    img: certK3,
  },
  {
    id: 1,
    title: 'Webinar Level Up Series',
    issuer: 'Agaté Academy × Kemendikdasmen',
    date: '16 Jul – 26 Nov 2025',
    desc: 'Sertifikat partisipasi pada Webinar Level Up Series yang diselenggarakan oleh Agaté Academy bekerja sama dengan Kemendikdasmen.',
    tag: 'Game Dev',
    color: 'var(--accent2)',
    img: certAgate,
  },
  {
    id: 2,
    title: 'IGDX Career Seminar',
    issuer: 'Kominfo × AGI × Politeknik Negeri Jakarta',
    date: '18 Desember 2024',
    desc: 'Peserta IGDX Career Seminar "Career Guidance For Aspiring Game Developer" yang diselenggarakan oleh Kementerian Komunikasi dan Informatika.',
    tag: 'Game Industry',
    color: '#f59e0b',
    img: certIgdx,
  },
  {
    id: 3,
    title: 'Unity Essentials Pathway',
    issuer: 'Unity Technologies',
    date: '08 September 2025',
    desc: 'Menyelesaikan Unity Essentials Pathway — jalur pembelajaran resmi dari Unity Technologies untuk dasar-dasar pengembangan game dengan Unity.',
    tag: 'Unity',
    color: 'var(--accent3)',
    img: certUnity,
  },
]

function CertCard({ cert, onOpen }) {
  const ref = useReveal()
  return (
    <div className="cert-card reveal" ref={ref} onClick={() => onOpen(cert)}>
      <div className="cert-img">
        <img src={cert.img} alt={cert.title} />
        <div className="cert-overlay">
          <span>Lihat Sertifikat</span>
        </div>
      </div>
      <div className="cert-info">
        <span className="cert-tag" style={{ '--c': cert.color }}>{cert.tag}</span>
        <h3>{cert.title}</h3>
        <p className="cert-issuer">{cert.issuer}</p>
        <p className="cert-date">{cert.date}</p>
      </div>
    </div>
  )
}

export default function Certificates() {
  const [active, setActive] = useState(null)
  const label = useReveal()
  const h2 = useReveal()
  const sub = useReveal()

  return (
    <section className="certificates" id="certificates">
      <div className="container">
        <p className="section-label reveal" ref={label}>Certificates & Achievements</p>
        <h2 className="reveal" ref={h2}>Sertifikasi & Pencapaian</h2>
        <p className="cert-sub reveal" ref={sub}>
          Sertifikasi formal dan pencapaian akademik di bidang teknologi game dan industri kreatif.
        </p>

        <div className="certs-grid">
          {certs.map(c => <CertCard key={c.id} cert={c} onOpen={setActive} />)}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div className="lightbox open" role="dialog" aria-modal="true">
          <div className="lightbox-backdrop" onClick={() => setActive(null)} />
          <div className="lightbox-panel cert-lightbox-panel">
            <button className="lightbox-close" onClick={() => setActive(null)}>&times;</button>
            <img src={active.img} alt={active.title} className="cert-full-img" />
            <div className="lightbox-meta" style={{ marginTop: '1.25rem' }}>
              <span className="lightbox-tag" style={{ background: `${active.color}22`, borderColor: `${active.color}44`, color: active.color }}>
                {active.tag}
              </span>
              <span className="lightbox-tag">{active.date}</span>
            </div>
            <h3>{active.title}</h3>
            <p className="lightbox-role">{active.issuer}</p>
            <p>{active.desc}</p>
          </div>
        </div>
      )}
    </section>
  )
}
