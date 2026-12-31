const steps = [
  {
    number: '01',
    title: 'Understand first',
    text: 'I try to understand the real problem before choosing tools or adding features.',
  },
  {
    number: '02',
    title: 'Build small',
    text: 'I start with the smallest useful version, so the idea becomes real quickly.',
  },
  {
    number: '03',
    title: 'Test honestly',
    text: 'I check what works, what breaks and what is still only an assumption.',
  },
  {
    number: '04',
    title: 'Improve in steps',
    text: 'I fix the important things first and keep the product simple.',
  },
]

export function HowIWork() {
  return (
    <section className="section" aria-labelledby="process-heading">
      <div className="wrap">
        <p className="meta section-label" id="process-heading">
          005/ HOW I WORK
        </p>
        <ol className="process-list">
          {steps.map((step) => (
            <li className="process-row" key={step.number}>
              <span className="meta">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
