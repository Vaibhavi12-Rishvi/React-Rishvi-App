import Button from '../common/Button'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import { partnerContent } from '../../data/home'
import './CertifiedPartner.css'

function CertifiedPartner() {
  const { eyebrow, title, highlight, text, button, certificate } = partnerContent

  return (
    <section className="partner">
      <div className="container partner__inner">
        <Reveal>
          <span className="partner__eyebrow">{eyebrow}</span>
          <h2 className="partner__title">
            {title} <strong>{highlight}</strong>
          </h2>
          <p className="partner__text">{text}</p>
          <Button to={button.path} icon={<Icon name="arrow" size={18} />}>
            {button.label}
          </Button>
        </Reveal>

        <Reveal delay={150}>
          <div className="partner__visual">
            <img src={certificate} alt="Linnworks Certified Partner certificate for Rishvi" />
            <span className="partner__tag">
              <Icon name="check" size={14} /> Certified Partner
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CertifiedPartner
