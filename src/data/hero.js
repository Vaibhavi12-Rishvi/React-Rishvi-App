import shopifyLogo from '../assets/uk-logos/shopify.png'
import odooLogo from '../assets/uk-logos/odoo.png'
import xeroLogo from '../assets/uk-logos/xero.png'
import quickbooksLogo from '../assets/uk-logos/quickbooks.png'
import sageLogo from '../assets/uk-logos/sage.png'
import evriLogo from '../assets/EVRIRound.png'

export const heroContent = {
  badge: 'Your partner for digital growth',
  titleStart: 'Integration engineering for',
  titleHighlight: 'retail that never stops',
  description:
    'From Linnworks and Odoo integrations to custom web and software builds, we help ecommerce businesses automate, connect and scale with confidence.',
  primaryCta: { label: 'Start your project', path: '/contact' },
  secondaryCta: { label: 'See what we do', path: '/services' },
}

export const trustPoints = [
  'Linnworks Certified Partner',
  'Odoo Partner',
  'UK-based team',
]

export const heroStats = [
  { value: '630', label: 'Projects delivered' },
  { value: '900+', label: 'Happy clients' },
  { value: '12+', label: 'Years with Linnworks' },
]

// angle is the position on the orbit ring, in degrees
export const orbitLogos = [
  { name: 'Shopify', src: shopifyLogo, angle: 0 },
  { name: 'Odoo', src: odooLogo, angle: 60 },
  { name: 'Xero', src: xeroLogo, angle: 120 },
  { name: 'Evri', src: evriLogo, angle: 180 },
  { name: 'QuickBooks', src: quickbooksLogo, angle: 240 },
  { name: 'Sage', src: sageLogo, angle: 300 },
]
