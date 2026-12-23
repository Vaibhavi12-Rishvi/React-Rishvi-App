import { useState } from 'react'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { faqContent } from '../../data/home'
import './Faq.css'

function Faq() {
  const [openIndex, setOpenIndex] = useState(null)
  const { image, badges, items } = faqContent

  const toggle = (index) => setOpenIndex(openIndex === index ? null : index)

  return (
    <section className="section faq">
      <div className="container faq__inner">
        <Reveal>
          <div className="faq__visual">
            <img src={image} alt="Developer working on a laptop" />
            {badges.map((badge) => (
              <div className={`faq__badge ${badge.className}`} key={badge.value}>
                <span>
                  <Icon name={badge.icon} size={20} />
                </span>
                <div>
                  <strong>{badge.value}</strong>
                  <small>{badge.label}</small>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <SectionHeading
            align="left"
            eyebrow="FAQs"
            title="Questions we get"
            highlight="asked often"
          />

          <ul className="faq__list">
            {items.map((item, index) => {
              const isOpen = openIndex === index
              return (
                <li key={item.question} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq__question"
                    aria-expanded={isOpen}
                    onClick={() => toggle(index)}
                  >
                    {item.question}
                    <span className="faq__plus">
                      <Icon name="plus" size={18} />
                    </span>
                  </button>
                  <div className="faq__answer">
                    <p>{item.answer}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default Faq
