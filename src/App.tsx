/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { CatalogSection } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IdentitySection } from './components/IdentitySection';
import { IntroStrip } from './components/IntroStrip';
import { Navbar } from './components/Navbar';
import { CASE_DESIGNS } from './data/designs';

export default function App() {
  const [selectedDesignName, setSelectedDesignName] = useState<string>(
    CASE_DESIGNS[0]?.name ?? 'Bandera & Sol de Mayo'
  );

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1F22]">
      <Navbar />
      <main>
        <Hero />
        <IntroStrip />
        <section
          aria-label="Colección Pampa Cases"
          className="border-b border-[#1C1F22]/8 bg-[#F7F4EE] py-8 sm:py-10 lg:py-12"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_pkrixbpkrixbpkri_031de56c.jpg"
              alt="Colección de fundas para iPhone Pampa Cases sobre cemento"
              referrerPolicy="no-referrer"
              className="block h-auto w-full rounded-2xl object-contain"
            />
          </div>
        </section>
        <CatalogSection onSelectDesignForInquiry={setSelectedDesignName} />
        <IdentitySection />
        <BenefitsSection />
        <ContactSection
          selectedDesignName={selectedDesignName}
          onSelectedDesignChange={setSelectedDesignName}
        />
      </main>
      <Footer />
    </div>
  );
}
