import Icon from '../common/Icon'
import SectionHeading from '../common/SectionHeading'
import { clients, counters } from '../../data/home'
import './Clients.css'

function Clients() {
  // The list is repeated so the scrolling track loops without a gap
  const track = [...clients, ...clients]

  return (
    <>
      <section className="section clients">
        <div className="container">
          <SectionHeading
            eyebrow="Our clients"
            title="Trusted by 500+ ecommerce"
            highlight="businesses"
            description="From growing online shops to established brands, we help teams streamline operations with solutions built around them."
          />
        </div>

        <div className="clients__marquee">
          <div className="clients__track">
            {track.map((client, index) => (
              <div className="clients__item" key={`${client.name}-${index}`}>
                <img src={client.logo} alt={client.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="counters">
        <div className="container counters__grid">
          {counters.map((counter) => (
            <div className="counters__item" key={counter.label}>
              <Icon name={counter.icon} size={34} />
              <strong>{counter.value}</strong>
              <span>{counter.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Clients
