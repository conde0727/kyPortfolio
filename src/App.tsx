import './index.css'
import { NavBar } from './components/NavBar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { StudentLife } from './sections/StudentLife'
import { Certificates } from './sections/Certificates'
import { Services } from './sections/Services'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Certificates />
        <StudentLife />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
