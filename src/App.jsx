import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Lightbox from './components/Lightbox'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work onOpen={setActiveProject} />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p>© 2024 Azzam Shalahuddin Wafi · SMK Wikrama Bogor</p>
          <a href="#" className="footer-link">Lihat Tech & System Lab Saya →</a>
        </div>
      </footer>
      <Lightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}
