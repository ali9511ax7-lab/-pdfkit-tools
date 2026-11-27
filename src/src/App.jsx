import { useState } from 'react'
import {
  FileText, Combine, Scissors, Minimize2,
  Image, RotateCw, Hash, ShieldCheck,
  Zap, ArrowRight, Menu, X
} from 'lucide-react'
import MergePDF from './MergePDF'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentTool, setCurrentTool] = useState('home')

  const tools = [
    { name: 'Merge PDF', desc: 'Combine multiple PDF files into one.', icon: Combine, color: 'purple', id: 'merge' },
    { name: 'Split PDF', desc: 'Extract pages from your PDF files.', icon: Scissors, color: 'blue' },
    { name: 'Compress PDF', desc: 'Reduce PDF file size easily.', icon: Minimize2, color: 'green' },
    { name: 'Image to PDF', desc: 'Convert your images into PDF files.', icon: Image, color: 'orange' },
    { name: 'Rotate PDF', desc: 'Rotate PDF pages in seconds.', icon: RotateCw, color: 'pink' },
    { name: 'Add Page Numbers', desc: 'Number your PDF pages quickly.', icon: Hash, color: 'yellow' }
  ]

  if (currentTool === 'merge') {
    return (
      <>
        <button
          onClick={() => setCurrentTool('home')}
          style={{ margin: 20, padding: 10, cursor: 'pointer' }}
        >
          ← Back to Home
        </button>
        <MergePDF />
      </>
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#" onClick={() => setCurrentTool('home')}>
          <span className="logo-icon"><FileText size={23} /></span>
          <span>PDF<span className="logo-accent">Kit</span></span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#tools" onClick={() => setMenuOpen(false)}>All Tools</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-badge">
            <Zap size={15} /> Simple. Fast. Free.
          </div>

          <h1>
            All your PDF tools.
            <br />
            <span>One simple place.</span>
          </h1>

          <p className="hero-description">
            Work smarter with your documents. Merge, split, compress
            and convert PDF files in seconds.
          </p>

          <a href="#tools" className="primary-button">
            Explore All Tools <ArrowRight size={18} />
          </a>

          <div className="trust-row">
            <span><ShieldCheck size={17} /> Easy to use</span>
            <span><Zap size={17} /> Fast processing</span>
            <span><ShieldCheck size={17} /> Privacy focused</span>
          </div>
        </section>

        <section className="tools-section" id="tools">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR PDF TOOLS</span>
              <h2>Everything you need</h2>
              <p>Powerful PDF tools, completely free to use.</p>
            </div>
          </div>

          <div className="tools-grid">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <article className="tool-card" key={tool.name}>
                  <div className={`tool-icon ${tool.color}`}>
                    <Icon size={25} />
                  </div>
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                  <button
                    className="tool-link"
                    onClick={() => tool.id === 'merge' && setCurrentTool('merge')}
                  >
                    Open Tool <ArrowRight size={16} />
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="privacy-section" id="about">
          <div className="privacy-icon"><ShieldCheck size={30} /></div>
          <div>
            <h2>Your files deserve privacy.</h2>
            <p>Our goal is to process your documents securely and make PDF tasks simple.</p>
          </div>
        </section>
      </main>

      <footer id="footer">
        <a className="logo" href="#">
          <span className="logo-icon"><FileText size={20} /></span>
          <span>PDF<span className="logo-accent">Kit</span></span>
        </a>
        <p>Free PDF tools for everyone.</p>
        <small>© 2026 PDFKit. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default App
        
