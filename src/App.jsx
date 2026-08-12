import { useState } from 'react'
import './App.css'
import { stages } from './data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Stage from './components/Stage'
import Footer from './components/Footer'
import Particles from './components/Particles'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'

function App() {
  const [filter, setFilter] = useState('all')

  return (
    <div className="app">
      <div className="bg-fx">
        <div className="grid-overlay" />
        <div className="aurora a1" />
        <div className="aurora a2" />
        <div className="aurora a3" />
        <Particles />
      </div>

      <ScrollProgress />
      <Navbar />

      <main className="wrap">
        <Hero />
        <Overview filter={filter} setFilter={setFilter} />
        <div className="stages">
          {stages.map((s, i) => (
            <Stage key={s.step} stage={s} filter={filter} index={i} />
          ))}
        </div>
        <Footer />
      </main>

      <BackToTop />
    </div>
  )
}

export default App