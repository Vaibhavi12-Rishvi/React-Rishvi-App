export const navLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Linnworks', path: '/linnworks' },
  { label: 'Website Development', path: '/website-development' },
  { label: 'Services', path: '/services' },
  { label: 'Odoo Partner', path: '/odoo-partner' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'E-Invoicing', path: '/e-invoicing' },
]

export const footerGroups = [
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Portfolio', path: '/portfolio' },
      { label: 'Blogs', path: '/blogs' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Linnworks Implementation', path: '/linnworks' },
      { label: 'Odoo Development', path: '/odoo-partner' },
      { label: 'Website Development', path: '/website-development' },
      { label: 'Our Documentation', path: '/documentation' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Latest News', path: '/news' },
      { label: 'FAQs', path: '/faqs' },
      { label: 'Technical Support', path: '/support' },
      { label: 'Careers', path: '/careers' },
    ],
  },
]

// every page that has a route, without duplicates (pages are placeholders until designed)
const allLinks = [...navLinks, ...footerGroups.flatMap((group) => group.links)]
export const pageRoutes = allLinks.filter(
  (link, index) => allLinks.findIndex((other) => other.path === link.path) === index,
)
