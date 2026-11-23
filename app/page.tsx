import React from 'react';
import Header from './common/header';
import Footer from './common/footer';
import MeInNutshell from './nutShell';
import HeroSection from './heroSection';
import ProductCaseStudies from './project';
import GetInTouchSection from './contact';

export default function Home() {
  return (
    <div style={{ background: '#fff !important', }}>
      <Header />
      <HeroSection />
      <MeInNutshell />
      <ProductCaseStudies />
      <GetInTouchSection />
      <Footer />
    </div>
  );
}
