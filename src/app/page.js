import Header from '@/components/Header'
import Hero from '@/components/Hero'
import FeaturedServices from '@/components/FeaturedServices'
import TargetAudience from '@/components/TargetAudience'
import Problems from '@/components/Problems'
import Services from '@/components/Services'
import Differentials from '@/components/Differentials'
import Process from '@/components/Process'
import Authority from '@/components/Authority'
import FinalCTA from '@/components/FinalCTA'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import WhatsAppWidget from '@/components/WhatsAppWidget'

const title = 'Sentinel Engenharia | PPCI/AVCB, NR-13 e NR-12 em Natal'
const description =
  'Projeto PPCI e AVCB/CLCB, inspeção NR-13 de vasos de pressão e adequação NR-12 em Natal, Parnamirim e Grande Natal. Diagnóstico inicial gratuito.'

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Sentinel Engenharia',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <FeaturedServices />
      <TargetAudience />
      <Problems />
      <Services />
      <Differentials />
      <Process />
      <Authority />
      <FinalCTA />
      <ContactForm />
      <Footer />
      <WhatsAppWidget />
    </main>
  )
}
