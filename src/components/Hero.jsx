import { useEffect, useRef } from 'react'

export default function Hero() {
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return
      setTimeout(() => el.classList.add('visible'), 150 + i * 120)
    })
  }, [])

  const r = (i) => (el) => (itemsRef.current[i] = el)

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-tag reveal" ref={r(0)}>3D Artist · Game Dev Student</p>
        <h1 className="hero-title reveal" ref={r(1)}>
          Hi, I'm <span>Azzam</span><br />Shalahuddin Wafi
        </h1>
        <p className="hero-school reveal" ref={r(2)}>3D Artist & Game Dev Student at SMK Wikrama</p>
        <p className="hero-sub reveal" ref={r(3)}>
          Selamat datang di ruang kreatif saya. Saya adalah seorang pelajar SMK yang fokus pada pengembangan aset 3D dan teknologi game. Web ini merupakan wadah pameran portofolio visual, proyek game, dan dokumentasi perkembangan belajar saya.
        </p>
        <div className="hero-cta reveal" ref={r(4)}>
          <button className="btn-primary" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
            Lihat Portofolio
          </button>
          <a
            href="https://www.linkedin.com/in/azzam-shalahuddin-wafi-ba2248329/"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            Profil LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
