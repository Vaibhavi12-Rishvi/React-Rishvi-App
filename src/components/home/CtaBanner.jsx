import Button from '../common/Button'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import { company } from '../../data/home'
import './CtaBanner.css'

function CtaBanner() {
  return (
    <section className="cta">
      <div className="container">
        <Reveal>
          <div className="cta__box">
            <div className="cta__content">
              <span className="cta__tag">Let&apos;s talk</span>
              <h2>
                Integration engineering for{' '}
                <mark>retail that never stops</mark>
              </h2>
              <p>
                Tell us what you want to connect, automate or build, and our
                team will get back to you with a clear plan.
              </p>
            </div>

            <div className="cta__actions">
              <Button to="/contact">Talk to our team</Button>
              <a className="cta__mail" href={`mailto:${company.email}`}>
                <Icon name="mail" size={18} />
                {company.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CtaBanner
