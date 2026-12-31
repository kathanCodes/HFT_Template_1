import { FIRM } from '../content'
import './Contact.css'

const Contact = () => {
  return (
    <section className="contact-section brutalist-section" id="contact" aria-labelledby="contact-title">
      <div className="brutalist-container">
        <h2 className="section-title" id="contact-title">
          Talk to the Desk
        </h2>
        <div className="contact-grid">
          <a className="contact-card" href={`mailto:${FIRM.email}?subject=${encodeURIComponent('Enquiry')}`}>
            <span className="contact-card__label">GENERAL &amp; RESEARCH</span>
            <span className="contact-card__value">{FIRM.email}</span>
            <span className="contact-card__arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a className="contact-card" href={`mailto:${FIRM.careersEmail}?subject=${encodeURIComponent('Careers')}`}>
            <span className="contact-card__label">CAREERS</span>
            <span className="contact-card__value">{FIRM.careersEmail}</span>
            <span className="contact-card__arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
