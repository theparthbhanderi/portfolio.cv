import { HelloLink } from './HelloLink'

export function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#top">
          PARTH BHANDERI
        </a>
        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
          </nav>
          <HelloLink href="#contact">Say hello</HelloLink>
        </div>
      </div>
    </header>
  )
}
