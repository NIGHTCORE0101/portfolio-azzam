import { useReveal } from '../hooks/useReveal'
import profileImg from '../assets/profile.png'

function Stat({ num, label }) {
  const ref = useReveal()
  return (
    <div className="stat reveal" ref={ref}>
      <span className="stat-num">{num}</span>
      <span>{label}</span>
    </div>
  )
}

export default function About() {
  const label = useReveal()
  const img = useReveal()
  const h2 = useReveal()
  const p1 = useReveal()

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-img reveal" ref={img}>
            <img src={profileImg} alt="Azzam Shalahuddin Wafi" className="profile-photo" />
          </div>
          <div className="about-text">
            <p className="section-label reveal" ref={label}>About Me</p>
            <h2 className="reveal" ref={h2}>Pelajar SMK yang<br />membangun dunia 3D.</h2>
            <p className="reveal" ref={p1}>
              Saat ini saya menempuh pendidikan di SMK Wikrama, mendalami dunia IT dan Game Development. Fokus utama saya terletak pada workflow pembuatan aset 3D menggunakan Blender, mulai dari tahap modeling, texturing, hingga optimasi aset agar siap diintegrasikan ke dalam game engine seperti Unity dan Unreal Engine. Sebagai seorang pelajar, saya menyukai tantangan dalam menerjemahkan imajinasi visual ke dalam bentuk tiga dimensi yang interaktif dan optimal.
            </p>
            <div className="about-stats">
              <Stat num="3+" label="Sertifikat" />
              <Stat num="10+" label="Proyek 3D" />
              <Stat num="2" label="Game Engine" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
