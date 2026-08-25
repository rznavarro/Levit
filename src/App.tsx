/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { StorySection } from './components/StorySection';
import { ServicesDeepDive } from './components/ServicesDeepDive';
import { PropertiesShowcase } from './components/PropertiesShowcase';
import { GeographicCoverage } from './components/GeographicCoverage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PropertyModal } from './components/PropertyModal';
import { ContactSettingsModal } from './components/ContactSettingsModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { INITIAL_CONTACT_CONFIG } from './data/levitData';
import { ContactConfig, Property, QueryType } from './types';

export default function App() {
  const [contactConfig, setContactConfig] = useState<ContactConfig>(() => {
    try {
      const saved = localStorage.getItem('levit_contact_config');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return INITIAL_CONTACT_CONFIG;
  });

  const [selectedQueryType, setSelectedQueryType] = useState<QueryType>('general');
  const [selectedPropertyModal, setSelectedPropertyModal] = useState<Property | null>(null);
  const [prefilledPropertyCode, setPrefilledPropertyCode] = useState<string>('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSaveContactConfig = (newConfig: ContactConfig) => {
    setContactConfig(newConfig);
    try {
      localStorage.setItem('levit_contact_config', JSON.stringify(newConfig));
    } catch {
      // ignore
    }
  };

  const handleOpenTasacion = () => {
    setSelectedQueryType('tasacion');
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectQueryType = (type: QueryType) => {
    setSelectedQueryType(type);
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookVisit = (property: Property) => {
    setSelectedPropertyModal(null);
    setPrefilledPropertyCode(property.code);
    setSelectedQueryType('visita');
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#e2e8f0] flex flex-col selection:bg-[#c5a880] selection:text-[#0b0d12]">
      {/* Top Fixed Navbar */}
      <Navbar
        contactConfig={contactConfig}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Hero Section */}
      <main className="flex-1">
        <Hero
          contactConfig={contactConfig}
          onOpenTasacion={handleOpenTasacion}
        />

        {/* Dviga-style Section 01: Bold Stats & Metrics */}
        <StatsSection />

        {/* Dviga-style Section 02: Narrative Long Editorial Story (Florida 860, 20 Years Experience) */}
        <StorySection contactConfig={contactConfig} />

        {/* Dviga-style Section 03: Deep Dive into Levit's 4 Core Services */}
        <ServicesDeepDive
          contactConfig={contactConfig}
          onSelectQueryType={handleSelectQueryType}
        />

        {/* Section 04: Curated Properties Showcase */}
        <PropertiesShowcase
          contactConfig={contactConfig}
          onSelectProperty={(prop) => setSelectedPropertyModal(prop)}
          onBookVisit={handleBookVisit}
        />

        {/* Dviga-style Section 05: Geographic & Territorial Coverage (CABA & GBA) */}
        <GeographicCoverage />

        {/* Section 06: Segmented Contact Hub */}
        <ContactSection
          contactConfig={contactConfig}
          selectedQueryType={selectedQueryType}
          onQueryTypeChange={setSelectedQueryType}
          prefilledPropertyCode={prefilledPropertyCode}
        />
      </main>

      {/* Footer with legal notes & real data */}
      <Footer
        contactConfig={contactConfig}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onSelectQueryType={handleSelectQueryType}
      />

      {/* Sticky Floating WhatsApp */}
      <WhatsAppFloatingButton contactConfig={contactConfig} />

      {/* Property Details Modal */}
      <PropertyModal
        property={selectedPropertyModal}
        onClose={() => setSelectedPropertyModal(null)}
        contactConfig={contactConfig}
        onBookVisit={handleBookVisit}
      />

      {/* Contact Channel Verifier / Settings Modal */}
      <ContactSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={contactConfig}
        onSave={handleSaveContactConfig}
      />
    </div>
  );
}
