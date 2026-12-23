import { Link } from 'react-router-dom'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { services, servicesContent } from '../../data/home'
import './Services.css'

function Services() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading {...servicesContent} />

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 100}>
              <article className="service-card">
                <span className="service-card__icon">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to={service.path} className="service-card__link">
                  {service.linkLabel} <Icon name="arrow" size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="services__more">
          <Button to="/services" icon={<Icon name="arrow" size={18} />}>
            Browse all services
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Services
