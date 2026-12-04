'use client';

import LandingHero from '../anuncio/AnuncioHero';
import ComoFuncionaSection from '../anuncio/ComoFuncionaSection';
import TrustSection from '../anuncio/TrustSection';
import AvulsosSection from '../anuncio/AvulsosSection';
import PricingSection from './PricingSection';
import FAQSection from './FAQSection';
import ServicePreview from '../commercial/ServicePreview';
import ServiceCards from '../commercial/ServiceCards';

export default function HomePage() {
  return <>
    <div id="home"><LandingHero /></div>
    <ServiceCards />
    <div id="how-it-works"><ComoFuncionaSection /></div>
    <div id="services"><AvulsosSection /></div>
    <div id="pricing"><div id="planos"><PricingSection /></div></div>
    <div id="features"><ServicePreview /></div>
    <div id="about"><TrustSection /></div>
    <div id="faq"><FAQSection /></div>
  </>;
}
