import { RESEARCH } from '../content'
import './Research.css'

const Research = () => {
  return (
    <section className="research-section" id="research" aria-labelledby="research-title">
      <div className="brutalist-container">
        <h2 className="section-title inverted-title" id="research-title">
          Research &amp; Whitepapers
        </h2>

        <ul className="research-list">
          {RESEARCH.map((paper) => (
            <li key={paper.title} className="research-row">
              <div className="research-info">
                <h3 className="research-title">{paper.title}</h3>
                <span className="research-author">{paper.author}</span>
              </div>
              <p className="research-math">
                <span aria-hidden="true">{paper.formula}</span>
                <span className="sr-only">{paper.spoken}</span>
              </p>
              <a className="research-action" href="#contact">
                REQUEST_<span className="sr-only"> the paper “{paper.title}”</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Research
