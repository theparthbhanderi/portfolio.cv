import { PhotoSlider } from './PhotoSlider'

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="wrap about-grid">
        <figure className="photo-frame">
          <PhotoSlider />
          <figcaption className="meta">
            SURAT, INDIA. COMPUTER ENGINEERING, CLASS OF 2026.
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="meta section-label">003/ ABOUT</p>
          <h2 className="about-heading" id="about-heading">
            A builder at the start, serious about doing the work <em>properly</em>.
          </h2>
          <p>
            I completed my B.Tech in Computer Engineering at Indus University in 2026. My confirmed
            project work uses Python, JavaScript, HTML and CSS. I am now exploring React, Django,
            FastAPI, machine learning, Git, Docker and local AI tools.
          </p>
          <p>
            I like practical software, Apple technology, photography, cricket, movies and good value
            for money. I am working on one clear habit: less endless research, more finished work.
          </p>
          <p>
            I am preparing for postgraduate study in New Zealand for the July 2027 intake. The course
            is not decided yet. After that, I want the next step of my career to be in New Zealand.
          </p>
        </div>
      </div>
    </section>
  )
}
