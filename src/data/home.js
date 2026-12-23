import aboutImgOne from '../assets/about-img-2-1.jpg'
import aboutImgTwo from '../assets/about-img-3-1.jpg'
import faqImg from '../assets/about-img-1-1.png'
import certificate from '../assets/Linnworks-Certified-Partner-Certificate-340x240-1.png'
import isoLogo from '../assets/9138d2_05c1b6701b7b4277a30a1bfc8b2ce527mv2-1.webp'
import cmmiLogo from '../assets/CMMI-3-2048x1075.webp'

import stoneyRacing from '../assets/dLnL6Ib-200x200-1.jpg'
import askLogo from '../assets/ask-logo-light_9828265a-2a50-4bc8-9f23-801b00246360-1.png'
import lovelyGift from '../assets/LGG_Logo.avif'
import blancSpace from '../assets/png-logo-0B051D.avif'
import orangePackaging from '../assets/OrangeLogo_y.svg'
import weCanSourceIt from '../assets/20241107-095825.png'
import furnishings from '../assets/ffl-logo-smaller-120x91-1.png'
import autoArt from '../assets/AutoArt-Small.jpeg'
import bourkeSports from '../assets/image_png.webp'

import cssLogo from '../assets/CSS3_logo_and_wordmark.svg'
import jsLogo from '../assets/image-4-1.png'
import reactLogo from '../assets/react_original_wordmark_logo_icon_146375.png'
import bootstrapLogo from '../assets/bootstrap-original-wordmark.png'
import angularLogo from '../assets/angular.png'
import javaLogo from '../assets/java-4-logo.svg'
import phpLogo from '../assets/PHP-logo.svg'
import pythonLogo from '../assets/Python-Symbol-2048x1152.png'
import csharpLogo from '../assets/Csharp_Logo.png'
import nodeLogo from '../assets/twitter_thumb_201604_node.png'
import wordpressLogo from '../assets/wordpress-logo-wordpress-icon-transparent-free-png.webp'
import mysqlLogo from '../assets/672dfced5422c158fb5a6002_mysql-logo.png'
import mongoLogo from '../assets/mongodb_thumbnail.png'

import newsOne from '../assets/UK-E-Invoicing-Becomes-Mandatory-from-April-2029-What-VAT-Registered-Businesses-Must-Know-01.webp'
import newsTwo from '../assets/How-to-Prepare-Your-Business-for-UK-E-Invoicing-Complete-Readiness-Checklist.webp'
import newsThree from '../assets/How-to-Connect-Odoo-ERP-with-Power-BI-for-Advanced-Business-Analytics.webp'

export const servicesContent = {
  eyebrow: 'Featured services',
  title: 'Services built to',
  highlight: 'move your business forward',
  description:
    'Practical, tailored solutions across Linnworks, Odoo, web and software, designed around the way you actually work.',
}

export const services = [
  {
    icon: 'box',
    title: 'Linnworks',
    text: 'Custom macros, scripts and integrations that keep your multichannel orders and stock running smoothly.',
    linkLabel: 'See Linnworks services',
    path: '/linnworks',
  },
  {
    icon: 'network',
    title: 'Odoo ERP',
    text: 'Implementation, customisation and support for Odoo, bringing sales, finance and inventory into one place.',
    linkLabel: 'Explore Odoo ERP',
    path: '/odoo-partner',
  },
  {
    icon: 'megaphone',
    title: 'Digital Marketing',
    text: 'SEO, PPC and social campaigns that bring the right audience to your brand.',
    linkLabel: 'See marketing services',
    path: '/services',
  },
  {
    icon: 'code',
    title: 'Software Development',
    text: 'Software built around your processes, from the first idea through launch and ongoing support.',
    linkLabel: 'Explore software development',
    path: '/services',
  },
  {
    icon: 'chat',
    title: 'Business Consultation',
    text: 'Clear, practical advice to help you choose the right tools and plan for steady growth.',
    linkLabel: 'Talk to an expert',
    path: '/contact',
  },
  {
    icon: 'monitor',
    title: 'Website Development',
    text: 'Fast, responsive websites on Shopify, WooCommerce, Magento and more that turn visitors into customers.',
    linkLabel: 'See website development',
    path: '/website-development',
  },
]

export const aboutContent = {
  eyebrow: 'About us',
  title: 'Helping businesses',
  highlight: 'work smarter and grow steadily',
  text: 'We find where your processes are holding you back and fix them, so your team spends less time on admin and more time on growth.',
  images: [aboutImgOne, aboutImgTwo],
}

export const clients = [
  { name: 'Stoney Racing', logo: stoneyRacing },
  { name: 'ASK', logo: askLogo },
  { name: 'Lovely Gift', logo: lovelyGift },
  { name: 'Blanc Space', logo: blancSpace },
  { name: 'Orange Packaging', logo: orangePackaging },
  { name: 'We Can Source It', logo: weCanSourceIt },
  { name: 'Furnishings For Less', logo: furnishings },
  { name: 'AutoArt Styling', logo: autoArt },
  { name: 'Bourke Sports', logo: bourkeSports },
]

export const counters = [
  { icon: 'gear', value: '630', label: 'Projects Completed' },
  { icon: 'headset', value: '28', label: 'IT Specialists' },
  { icon: 'heart', value: '900+', label: 'Happy Clients' },
  { icon: 'bulb', value: '650+', label: 'Smart Solutions' },
]

export const faqContent = {
  image: faqImg,
  badges: [
    { icon: 'check', value: '12+ years', label: 'of Linnworks expertise', className: 'faq__badge--top' },
    { icon: 'gear', value: '850+', label: 'SQL custom scripts', className: 'faq__badge--mid' },
    { icon: 'box', value: '5+', label: 'shipping integrations', className: 'faq__badge--bottom' },
  ],
  items: [
    {
      question: 'What can Rishvi do for my Linnworks account?',
      answer:
        'We build custom macros, SQL scripts and reports, shipping and channel integrations, and on-screen automation. We also offer consultancy, including a free 30-minute Linnworks Efficiency Audit.',
    },
    {
      question: 'Can you write custom SQL scripts for Linnworks?',
      answer:
        'Yes. We have delivered 850+ custom scripts and reports in LSL, C# and SQL, from sales analysis and inventory reports to channel linking reports.',
    },
    {
      question: 'How do your shipping integrations help?',
      answer:
        'Our 5+ shipping integrations create labels, manage manifests and send tracking back to Linnworks automatically, which saves manual work and reduces despatch errors.',
    },
  ],
}

export const partnerContent = {
  eyebrow: 'Who we are',
  title: 'Linnworks',
  highlight: 'Certified Partner',
  text: 'Rishvi Ltd is proud to be recognized as a Linnworks Certified Partner, demonstrating our expertise and commitment to excellence in providing tailored solutions for Linnworks users.',
  button: { label: 'Linnworks Services', path: '/linnworks' },
  certificate,
}

// Real review scores. Add full customer quotes to `testimonials` to show quote cards.
export const ratings = [
  { source: 'Trustpilot', score: '4.5', note: '16 reviews, all 5-star' },
  { source: 'Clutch', score: '4.8', note: 'Rated by verified clients' },
]

// Example: { quote: '...', name: 'Full Name', role: 'Company' }
export const testimonials = [
  {
    quote:
      "Have used Vinod and his team on many occasions and i have been very satisfied every time. They take their time understanding the issue related to Linnworks and marketplaces and come up with bespoke solutions that work saving you a lot of time and effort. Kudos.",
    name: 'P Rai',
  },
  {
    quote:
      "Vinod and the team have delivered some great solutions for our Linnworks setup - features that Linnworks themselves don't offer. Project timelines we were quoted proved to be a little ambitious, but the development work has been solid and to-spec. Many thanks!",
    name: 'JP Fahy',
  },
  {
    quote:
      'Vinod and his team are absolute geniuses when it comes to assisting me with Linnworks and other computer based tasks. From original brief to implementation and the after care service, Vinod ensures things are working smoothly.',
    name: 'Nick Harmston',
  },
  {
    quote:
      'I get a lot of enquiries from SME and some from enterprises, who would like to expand their business but do not have the time, expertise or resources to scale up their operations. Often their operations are quite complex, I have always referrred them to Rishvi LTD and not one customer has been let down',
    name: 'Navik',
  },
  {
    quote:
      "Rishvi Ltd has delivered a fully functional macro. They've conducted a few rounds of iterations to fix minor issues, but the project has been completed on time despite the tight deadline. Moreover, the team has demonstrated responsiveness, and excellent communication.",
    name: 'Jay Burgess',
  },
  {
    quote:
      'I struggled to find someone to create us a Macro for linnworks and was considering paying for Linnworks to do it, but they are very very expensive. We have used Rishvi to create 2 x Linnworks Macros now and they have done great work at a good price. Highly Recommended.',
    name: 'CASE CHIMP LTD',
  },
]

export const techTabs = [
  {
    label: 'Frontend',
    items: [
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: jsLogo },
      { name: 'React', logo: reactLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'Angular', logo: angularLogo },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Java', logo: javaLogo },
      { name: 'PHP', logo: phpLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C#', logo: csharpLogo },
      { name: 'Node.js', logo: nodeLogo },
      { name: 'WordPress', logo: wordpressLogo },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongoLogo },
    ],
  },
]

export const news = [
  {
    image: newsOne,
    category: 'E-Invoicing',
    title: 'UK E-Invoicing Becomes Mandatory from April 2029: What VAT-Registered Businesses Must Know',
    path: '/e-invoicing',
  },
  {
    image: newsTwo,
    category: 'E-Invoicing',
    title: 'How to Prepare Your Business for UK E-Invoicing: Complete Readiness Checklist',
    path: '/e-invoicing',
  },
  {
    image: newsThree,
    category: 'Odoo',
    title: 'How to Connect Odoo ERP with Power BI for Advanced Business Analytics',
    path: '/odoo-partner',
  },
]

export const accreditations = [
  {
    logo: isoLogo,
    tag: 'Information security',
    title: 'ISO/IEC 27001:2022',
    text: 'Certified to ISO/IEC 27001:2022, so your data is handled under a recognised information security standard.',
  },
  {
    logo: cmmiLogo,
    tag: 'Process quality',
    title: 'CMMI Level 3',
    text: 'Appraised at CMMI Level 3, with defined processes that keep our delivery consistent and improving.',
  },
]

export const company = {
  email: 'info@rishvi.co.uk',
  phone: '+44 20 8050 3432',
  phoneLocal: '020 8050 3432',
  address: '34 Plashet Grove, London E6 1AE',
}
