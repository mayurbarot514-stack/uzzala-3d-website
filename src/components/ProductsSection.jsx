import React, { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck, Filter, Layers, Wrench, ChevronRight } from 'lucide-react';
import SourcedImage from './SourcedImage.jsx';

export default function ProductsSection() {
  const [filter, setFilter] = useState('all'); // 'all' | 'uzzala' | 'airshuddhi'

  const products = [
    // --- UZZALA PRODUCTS ---
    {
      id: 'cbg-turnkey',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      category: 'cbg-epc',
      name: 'Turnkey Bio-CBG Plants',
      image: '/images/uzzala/uzzala-cbg-plant-installation-1.jpg',
      alt: 'Photograph of a Bio-CBG plant featured on Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/',
      shortDesc: 'Uzzala describes turnkey project execution for plants that produce Bio-CBG from organic feedstocks.',
      specs: [
        { label: 'Offering', value: 'Turnkey Bio-CBG plants' },
        { label: 'Process', value: 'Anaerobic digestion' }
      ]
    },
    {
      id: 'plug-flow',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      category: 'digesters',
      name: 'PLUG FLOW Multi Feed Digesters',
      image: '/images/uzzala/uzzala-plug-flow-digester.jpg',
      alt: 'Photograph of a plug-flow digester from Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/plug-flow-digester.php',
      shortDesc: 'Uzzala offers PLUG FLOW Multi Feed Digesters in association with Arciplug, Finland.',
      specs: [
        { label: 'Digester type', value: 'Plug flow' },
        { label: 'Offering', value: 'Multi-feed' }
      ]
    },
    {
      id: 'cstr-digester',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      category: 'digesters',
      name: 'CSTR Digester',
      image: '/images/uzzala/uzzala-cstr-digester.jpg',
      alt: 'Photograph of a CSTR digester from Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/cstr-digester.php',
      shortDesc: 'Uzzala describes CSTR digestion for semi-solid biomass and varied organic waste.',
      specs: [
        { label: 'Reactor type', value: 'Continuous stirred tank' },
        { label: 'Process', value: 'Anaerobic digestion' }
      ]
    },
    {
      id: 'organic-fertilizer',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      category: 'fertilizer',
      name: 'Organic Fertilizer Products',
      image: '/images/uzzala/uzzala-organic-bio-fertilizer.jpg',
      alt: 'Organic fertilizer product from Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/',
      shortDesc: 'Uzzala lists solid and liquid fermented organic manure among its fertilizer products.',
      specs: [
        { label: 'Products', value: 'FOM and LFOM' },
        { label: 'Company', value: 'Uzzala Bio Energy' }
      ]
    },

    // --- AIRSHUDDHI PRODUCTS ---
    {
      id: 'psa-biogas',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'gas-purification',
      name: 'Biogas Purification Plant',
      image: '/images/airshuddhi/biogas-purification-system-photo.jpg',
      alt: 'Photograph of Airshuddhi biogas purification vessels and process pipework from its official product page',
      source: 'https://www.airshuddhi.com/bio-gas-purification-plant.php',
      shortDesc: 'Airshuddhi describes a twin-tower PSA system with automated valve changeover.',
      specs: [
        { label: 'Process', value: 'Pressure swing adsorption' },
        { label: 'Configuration', value: 'Twin tower' }
      ]
    },
    {
      id: 'psa-nitrogen',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'industrial-gas',
      name: 'PSA Nitrogen Gas Generation Plants',
      image: '/images/airshuddhi/airshuddhi-psa-nitrogen-gas-plant.jpg',
      alt: 'Photograph of an Airshuddhi PSA nitrogen plant from its official product page',
      source: 'https://www.airshuddhi.com/psa-nitrogen-gas-plant.php',
      shortDesc: 'Airshuddhi lists PSA nitrogen plants; its product description identifies CMS adsorption.',
      specs: [
        { label: 'Process', value: 'PSA' },
        { label: 'Adsorbent', value: 'Carbon molecular sieve' }
      ]
    },
    {
      id: 'psa-oxygen',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'industrial-gas',
      name: 'PSA & VPSA Oxygen Gas Plants',
      image: '/images/airshuddhi/airshuddhi-psa-oxygen-gas-plant.jpg',
      alt: 'Photograph of an Airshuddhi oxygen plant from its official product page',
      source: 'https://www.airshuddhi.com/psa-oxygen-gas-plant.php',
      shortDesc: 'Airshuddhi lists PSA and VPSA oxygen generation plants.',
      specs: [
        { label: 'Processes', value: 'PSA and VPSA' },
        { label: 'Product', value: 'Oxygen generation' }
      ]
    },
    {
      id: 'h2s-scrubber',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'gas-purification',
      name: 'H₂S Biogas Scrubber',
      image: '/images/airshuddhi/airshuddhi-h2s-biogas-scrubber.jpg',
      alt: 'Photograph of gas-treatment equipment shown on Airshuddhi’s official H₂S scrubber page',
      source: 'https://www.airshuddhi.com/h2s-biogas-scrubber.php',
      shortDesc: 'Airshuddhi lists a biogas scrubber for hydrogen sulfide treatment.',
      specs: [
        { label: 'Application', value: 'Biogas treatment' },
        { label: 'Target compound', value: 'Hydrogen sulfide' }
      ]
    },
    {
      id: 'cng-compressor',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'compression',
      name: 'CNG Booster Compressors',
      image: '/images/airshuddhi/airshuddhi-cng-booster-compressor.jpg',
      alt: 'Photograph of an Airshuddhi CNG booster compressor from its official product page',
      source: 'https://www.airshuddhi.com/cng-booster-compressor.php',
      shortDesc: 'Airshuddhi lists CNG booster compressors in its product range.',
      specs: [
        { label: 'Product', value: 'CNG booster compressor' },
        { label: 'Company', value: 'Airshuddhi Engineers' }
      ]
    },
    {
      id: 'air-dryers',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      category: 'storage',
      name: 'Air Dryers & Pressure Vessels',
      image: '/images/airshuddhi/airshuddhi-air-dryers-pressure-vessels.jpg',
      alt: 'Photograph of Airshuddhi air dryers and pressure vessels from its official product page',
      source: 'https://www.airshuddhi.com/air-dryers-pressure-vessels.php',
      shortDesc: 'Airshuddhi’s published product range includes air dryers and pressure vessels.',
      specs: [
        { label: 'Products', value: 'Air dryers and pressure vessels' },
        { label: 'Company', value: 'Airshuddhi Engineers' }
      ]
    }
  ];

  const uzzalaCount = products.filter((product) => product.company === 'Uzzala Bio Energy').length;
  const airshuddhiCount = products.filter((product) => product.company === 'Airshuddhi Engineers').length;
  const filteredProducts =
    filter === 'all'
      ? products
      : filter === 'uzzala'
      ? products.filter((p) => p.company.includes('Uzzala'))
      : products.filter((p) => p.company.includes('Airshuddhi'));

  return (
    <section
      id="products"
      style={{
        position: 'relative',
        backgroundColor: '#151817',
        color: '#F5F5F0',
        padding: '120px 48px',
        zIndex: 10,
        borderTop: '1px solid rgba(191, 197, 195, 0.12)'
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            marginBottom: '64px'
          }}
        >
          <div style={{ maxWidth: '820px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(73, 125, 87, 0.15)',
                border: '1px solid rgba(73, 125, 87, 0.4)',
                color: '#8be0a0',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '20px'
              }}
            >
              <Wrench size={14} color="#497D57" />
              Verified Equipment & Machinery
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(34px, 4.5vw, 60px)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: '#FFFFFF'
              }}
            >
              ENGINEERED HARDWARE & <br />
              <span style={{ color: '#BFC5C3' }}>INDUSTRIAL GAS SOLUTIONS</span>
            </h2>
          </div>

          {/* Company Filter Tabs */}
          <div
            style={{
              display: 'inline-flex',
              background: 'rgba(13, 15, 14, 0.8)',
              padding: '4px',
              borderRadius: '10px',
              border: '1px solid rgba(191, 197, 195, 0.18)'
            }}
          >
            {[
              { id: 'all', label: `All Systems (${products.length})` },
              { id: 'uzzala', label: `Uzzala Bio Energy (${uzzalaCount})` },
              { id: 'airshuddhi', label: `Airshuddhi Engineers (${airshuddhiCount})` }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '8px',
                  border: 'none',
                  background: filter === btn.id ? '#497D57' : 'transparent',
                  color: filter === btn.id ? '#FFFFFF' : '#BFC5C3',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '32px'
          }}
        >
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              style={{
                background: 'rgba(21, 24, 23, 0.85)',
                border: '1px solid rgba(191, 197, 195, 0.16)',
                borderRadius: '18px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = prod.companyColor;
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.16)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.4)';
              }}
            >
              {/* Product photograph */}
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <SourcedImage
                  src={prod.image}
                  alt={prod.alt}
                  company={prod.company}
                  sourceUrl={prod.source}
                  style={{ height: '100%' }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    background: 'rgba(13, 15, 14, 0.85)',
                    border: `1px solid ${prod.companyColor}`,
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  {prod.company}
                </div>
              </div>

              {/* Product Details */}
              <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'rgba(191, 197, 195, 0.6)',
                    marginBottom: '8px'
                  }}
                >
                  {prod.category.toUpperCase()}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '14px',
                    lineHeight: 1.25
                  }}
                >
                  {prod.name}
                </h3>

                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.65,
                    color: '#BFC5C3',
                    marginBottom: '20px',
                    flexGrow: 1
                  }}
                >
                  {prod.shortDesc}
                </p>

                {/* Micro Specs */}
                <div
                  style={{
                    borderTop: '1px solid rgba(191, 197, 195, 0.12)',
                    paddingTop: '16px',
                    marginBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  {prod.specs.slice(0, 2).map((s, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '12px'
                      }}
                    >
                      <span style={{ color: 'rgba(191, 197, 195, 0.7)' }}>{s.label}:</span>
                      <span style={{ color: '#FFFFFF', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    background: 'rgba(28, 33, 31, 0.9)',
                    border: '1px solid rgba(191, 197, 195, 0.2)',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = prod.companyColor;
                    e.currentTarget.style.background = prod.companyColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.2)';
                    e.currentTarget.style.background = 'rgba(28, 33, 31, 0.9)';
                  }}
                >
                  <span>Request Engineering Specs</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
