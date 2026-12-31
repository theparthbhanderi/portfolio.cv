const rows = [
  ['Based in', 'Surat, Gujarat, India'],
  ['Education', 'B.Tech Computer Engineering, Indus University, 2026'],
  ['Main project', 'FixPix, an AI image restoration web tool'],
  ['Exploring', 'React, Django, FastAPI, ML and local AI tools'],
  ['Next', 'Preparing for postgraduate study in New Zealand, July 2027 intake. Course not decided.'],
  ['Interested in', 'Entry level software roles, internships and useful collaborations'],
  ['Instagram', '@parthbhanderi'],
  ['X', '@parthbhanderii'],
  ['Website', 'parthbhanderi.cv'],
]

export function Currently() {
  return (
    <section className="currently-shell" aria-labelledby="currently-heading">
      <div className="currently">
        <div className="wrap">
          <p className="meta section-label" id="currently-heading">
            004/ CURRENTLY
          </p>
          <dl>
            {rows.map(([label, detail]) => (
              <div className="currently-row" key={label}>
                <dt>{label}</dt>
                <dd>
                  {label === 'Instagram' ? (
                    <a href="https://www.instagram.com/parthbhanderi/" target="_blank" rel="noreferrer">
                      {detail}
                    </a>
                  ) : label === 'X' ? (
                    <a href="https://x.com/parthbhanderii" target="_blank" rel="noreferrer">
                      {detail}
                    </a>
                  ) : (
                    detail
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
