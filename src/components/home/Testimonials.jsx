import { useEffect, useState } from 'react'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { ratings, testimonials } from '../../data/home'
import './Testimonials.css'

const VISIBLE = 3
const INTERVAL = 4500

// shows 3 cards at a time and slides to the next one automatically
function QuoteCarousel({ items }) {
  const [start, setStart] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setStart((s) => (s + 1) % items.length), INTERVAL)
    return () => clearInterval(id)
  }, [paused, items.length])

  const go = (step) => setStart((s) => (s + step + items.length) % items.length)
  const visible = Array.from({ length: Math.min(VISIBLE, items.length) }, (_, i) => ({
    ...items[(start + i) % items.length],
    slot: i,
  }))

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button className="carousel__arrow" onClick={() => go(-1)} aria-label="Previous testimonial">
        <Icon name="arrow" size={20} />
      </button>

      <div className="carousel__track">
        {visible.map((item) => (
          <figure key={item.name} className={`quote-card quote-card--${item.slot}`}>
            <span className="quote-card__mark" aria-hidden="true">&ldquo;</span>
            <span className="quote-card__stars" aria-label="5 out of 5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Icon key={n} name="star" size={16} />
              ))}
            </span>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <span className="quote-card__avatar">{item.name.charAt(0)}</span>
              <strong>{item.name}</strong>
            </figcaption>
          </figure>
        ))}
      </div>

      <button className="carousel__arrow carousel__arrow--next" onClick={() => go(1)} aria-label="Next testimonial">
        <Icon name="arrow" size={20} />
      </button>

      <div className="carousel__dots">
        {items.map((item, i) => (
          <button
            key={item.name}
            className={i === start ? 'is-active' : ''}
            onClick={() => setStart(i)}
            aria-label={`Show testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="Client feedback"
          title="Rated highly by"
          highlight="the clients we serve"
          description="Independent review scores from the platforms our clients use."
        />

        <div className="testimonials__ratings">
          {ratings.map((rating) => (
            <Reveal key={rating.source}>
              <div className="rating-card">
                <strong className="gradient-text">{rating.score}</strong>
                <div>
                  <span className="rating-card__stars" aria-label={`${rating.score} out of 5`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="star" size={18} />
                    ))}
                  </span>
                  <p>
                    <b>{rating.source}</b> · {rating.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {testimonials.length > 0 && <QuoteCarousel items={testimonials} />}
      </div>
    </section>
  )
}

export default Testimonials
