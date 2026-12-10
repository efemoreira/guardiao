'use client';

import LandingHero from '../anuncio/AnuncioHero';
import TrustSection from '../anuncio/TrustSection';
import AvulsosSection from '../anuncio/AvulsosSection';
import PricingSummary from './PricingSummary';
import FAQSection from './FAQSection';
import ServiceCards from '../commercial/ServiceCards';

// Home enxuta: hero, serviços, preços avulsos (recolhidos), planos resumidos, equipe e FAQ curto.
export default function HomePage() {
  return <>
    <div id="home"><LandingHero /></div>
    <ServiceCards />
    <div id="services"><AvulsosSection compact /></div>
    <div id="pricing"><div id="planos"><PricingSummary /></div></div>
    <div id="about"><TrustSection compact /></div>
    <div id="faq"><FAQSection only={[0, 1, 3, 5]} /></div>
  </>;
}
