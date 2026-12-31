import { HelloLink } from './HelloLink'

export function Contact() {
  return (
    <section className="contact-shell" id="contact" aria-labelledby="contact-heading">
      <div className="contact">
        <div className="wrap">
          <p className="meta section-label">006/ CONTACT</p>
          <h2 id="contact-heading">Have an idea, an opportunity, or just want to say hello?</h2>
          <div className="contact-actions">
            <HelloLink href="mailto:theparthbhanderi@gmail.com" tone="ink">
              Email me
            </HelloLink>
            <a
              className="text-link"
              href="https://github.com/theparthbhanderi"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
          <p className="contact-handles">
            <a href="https://www.instagram.com/parthbhanderi/" target="_blank" rel="noreferrer">
              Instagram @parthbhanderi
            </a>
            <a href="https://x.com/parthbhanderii" target="_blank" rel="noreferrer">
              X @parthbhanderii
            </a>
          </p>
          <p className="meta">I READ EVERY SERIOUS MESSAGE. SIMPLE AND CLEAR IS BEST.</p>
        </div>
      </div>
    </section>
  )
}
