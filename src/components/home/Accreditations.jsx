import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import Icon from '../common/Icon'
import { accreditations } from '../../data/home'
import './Accreditations.css'

function Accreditations() {
  return (
    <section className="section accreditations">
      <div className="container">
        <SectionHeading
          eyebrow="Certified quality"
          title="Standards you can"
          highlight="rely on"
          description="Independently certified processes for information security and delivery quality."
        />

        <div className="accreditations__grid">
          {accreditations.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <article className="accreditation-card">
                <img src={item.logo} alt={`${item.title} logo`} loading="lazy" />
                <div>
                  <span className="accreditation-card__tag">
                    <Icon name="check" size={14} /> {item.tag}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Accreditations
