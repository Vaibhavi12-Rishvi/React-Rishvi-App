import symbol from '../../assets/rishvi-symbol-only.svg'
import certificate from '../../assets/Linnworks-Certified-Partner-Certificate-340x240-1.png'
import { orbitLogos } from '../../data/hero'
import './HeroVisual.css'

function HeroVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="visual__ring visual__ring--inner" />
      <div className="visual__ring visual__ring--outer" />

      <div className="visual__core">
        <img src={symbol} alt="" />
      </div>

      <div className="visual__orbit">
        {orbitLogos.map((logo) => (
          <div
            key={logo.name}
            className="visual__logo"
            style={{ '--angle': `${logo.angle}deg` }}
          >
            <div className="visual__logo-inner">
              <img src={logo.src} alt="" />
            </div>
          </div>
        ))}
      </div>

      <div className="visual__card visual__card--cert">
        <img src={certificate} alt="" />
        <span>Linnworks Certified Partner</span>
      </div>

      <div className="visual__card visual__card--stat">
        <strong className="gradient-text">99.98%</strong>
        <span>API uptime</span>
      </div>

      <div className="visual__card visual__card--status">
        <i /> Deployment successful
      </div>
    </div>
  )
}

export default HeroVisual
