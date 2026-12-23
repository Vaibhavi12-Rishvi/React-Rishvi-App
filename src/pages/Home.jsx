import Hero from '../components/home/Hero'
import Services from '../components/home/Services'
import About from '../components/home/About'
import Clients from '../components/home/Clients'
import Faq from '../components/home/Faq'
import CertifiedPartner from '../components/home/CertifiedPartner'
import Testimonials from '../components/home/Testimonials'
import Technologies from '../components/home/Technologies'
import News from '../components/home/News'
import Accreditations from '../components/home/Accreditations'
import CtaBanner from '../components/home/CtaBanner'

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Clients />
      <Faq />
      <CertifiedPartner />
      <Testimonials />
      <Technologies />
      <News />
      <Accreditations />
      <CtaBanner />
    </>
  )
}

export default Home
