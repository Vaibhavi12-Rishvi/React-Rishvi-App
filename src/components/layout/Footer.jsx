import { Link } from 'react-router-dom'
import logo from '../../assets/Rishvi-Logo-Horizontal-White-2048x636.png'
import certifiedBadge from '../../assets/white-certified-partner-logo-1536x1536-1.png'
import odooBadge from '../../assets/uk-logos/odoo.png'
import Button from '../common/Button'
import Icon from '../common/Icon'
import SocialIcon from '../common/SocialIcon'
import { footerGroups } from '../../data/navigation'
import { company } from '../../data/home'
import './Footer.css'

const socials = [
  { name: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/rishviltd' },
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/rishviltd' },
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/rishviltd' },
  { name: 'x', label: 'X', href: 'https://x.com/rishviltd' },
]

const contactItems = [
  { icon: 'whatsapp', text: company.phone, href: `https://wa.me/${company.phone.replace(/\D/g, '')}` },
  { icon: 'mail', text: company.email, href: `mailto:${company.email}` },
  { icon: 'phone', text: company.phoneLocal, href: `tel:${company.phone.replace(/\s/g, '')}` },
]

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} alt="Rishvi Hyper Commerce" className="footer__logo" />
          <p>Integration, software and ERP partner for UK retail and beyond.</p>

          <div className="footer__badges">
            <img src={certifiedBadge} alt="Linnworks Certified Partner" />
            <img src={odooBadge} alt="Odoo Partner" />
          </div>

          <ul className="footer__socials">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                  <SocialIcon name={social.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h4>{group.title}</h4>
            <ul className="footer__list">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h4>Contact Us</h4>
          <ul className="footer__contact">
            {contactItems.map((item) => (
              <li key={item.icon}>
                <span>
                  <Icon name={item.icon} size={18} />
                </span>
                <a href={item.href}>{item.text}</a>
              </li>
            ))}
          </ul>
          <Button to="/contact" icon={<Icon name="arrow" size={18} />}>
            Talk to an engineer
          </Button>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>ISO/IEC 27001:2022 · CMMI Level 3</p>
        <p>© {new Date().getFullYear()} Rishvi Ltd</p>
        <button type="button" onClick={scrollToTop}>
          Back to top <Icon name="arrow" size={14} />
        </button>
      </div>
    </footer>
  )
}

export default Footer
