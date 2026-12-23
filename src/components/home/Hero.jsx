import Button from '../common/Button'
import HeroVisual from './HeroVisual'
import { heroContent, heroStats, trustPoints } from '../../data/hero'
import './Hero.css'

const ArrowIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

function Hero() {
  const { badge, titleStart, titleHighlight, description, primaryCta, secondaryCta } = heroContent

  return (
    <section className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__blob hero__blob--blue" aria-hidden="true" />
      <div className="hero__blob hero__blob--pink" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <i /> {badge}
          </span>

          <h1 className="hero__title">
            <span className="hero__line">{titleStart}</span>
            <span className="hero__line hero__line--accent">{titleHighlight}</span>
          </h1>

          <p className="hero__description">{description}</p>

          <div className="hero__actions">
            <Button to={primaryCta.path} icon={ArrowIcon}>
              {primaryCta.label}
            </Button>
            <Button to={secondaryCta.path} variant="outline">
              {secondaryCta.label}
            </Button>
          </div>

          <ul className="hero__trust">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <dl className="hero__stats">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="gradient-text">{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}

export default Hero
