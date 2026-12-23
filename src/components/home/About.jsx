import Button from '../common/Button'
import Icon from '../common/Icon'
import Reveal from '../common/Reveal'
import SectionHeading from '../common/SectionHeading'
import { aboutContent } from '../../data/home'
import './About.css'

function About() {
  const { eyebrow, title, highlight, text, images } = aboutContent

  return (
    <section className="section about">
      <div className="container about__inner">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow={eyebrow}
            title={title}
            highlight={highlight}
            description={text}
          />
          <div className="about__button">
            <Button to="/about" icon={<Icon name="arrow" size={18} />}>
              More about us
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="about__images">
            <img className="about__img about__img--one" src={images[0]} alt="Rishvi team brainstorming" />
            <img className="about__img about__img--two" src={images[1]} alt="Rishvi team in a meeting" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
