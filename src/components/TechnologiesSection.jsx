import React, { useState } from 'react';
import { Cpu, Zap, Wind, ShieldAlert, Layers, ArrowUpRight, Check, Droplets } from 'lucide-react';
import SourcedImage from './SourcedImage.jsx';

export default function TechnologiesSection() {
  const [selectedTech, setSelectedTech] = useState(0);

  const technologies = [
    {
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      name: 'PLUG FLOW Multi Feed Digester',
      tagline: 'Anaerobic digestion for varied organic inputs',
      image: '/images/uzzala/uzzala-plug-flow-digester.jpg',
      alt: 'Photograph of a plug-flow digester from Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/plug-flow-digester.php',
      description:
        'Uzzala offers PLUG FLOW Multi Feed Digesters in association with Arciplug, Finland. The company presents this technology for processing varied organic inputs, including agricultural residues.',
      specs: [
        { label: 'Process', value: 'Anaerobic digestion' },
        { label: 'Digester type', value: 'Plug flow' },
        { label: 'Offering', value: 'Multi-feed' },
        { label: 'Association', value: 'Arciplug, Finland' }
      ],
      highlights: [
        'Designed for varied organic inputs',
        'Includes agricultural residues',
        'Uzzala Bio Energy offering',
        'Associated with Arciplug, Finland'
      ]
    },
    {
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      name: 'CSTR Digestion',
      tagline: 'Anaerobic digestion for semi-solid biomass',
      image: '/images/uzzala/uzzala-cstr-digester.jpg',
      alt: 'Photograph of a CSTR digester from Uzzala Bio Energy’s official website',
      source: 'https://www.uzzalabioenergy.com/cstr-digester.php',
      description:
        'Uzzala describes CSTR digestion for semi-solid biomass and varied organic waste. The process converts organic matter into biogas, with organic fertilizer among the company’s listed products.',
      specs: [
        { label: 'Process', value: 'Anaerobic digestion' },
        { label: 'Reactor type', value: 'Continuous stirred tank' },
        { label: 'Feedstock', value: 'Semi-solid biomass' },
        { label: 'Output', value: 'Biogas' }
      ],
      highlights: [
        'Uzzala Bio Energy offering',
        'For semi-solid biomass',
        'Biogas generation process',
        'Organic fertilizer also listed by Uzzala'
      ]
    },
    {
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      name: 'Biogas Purification',
      tagline: 'Pressure swing adsorption',
      image: '/images/airshuddhi/biogas-purification-system-photo.jpg',
      alt: 'Photograph of Airshuddhi biogas purification vessels and process pipework from its official product page',
      source: 'https://www.airshuddhi.com/bio-gas-purification-plant.php',
      description:
        'Airshuddhi describes a twin-tower pressure swing adsorption (PSA) system for biogas purification, with automated valve changeover.',
      specs: [
        { label: 'Process', value: 'Pressure swing adsorption' },
        { label: 'Configuration', value: 'Twin tower' },
        { label: 'Valve changeover', value: 'Automated' },
        { label: 'Application', value: 'Biogas purification' }
      ],
      highlights: [
        'Airshuddhi Engineers product',
        'Twin-tower PSA system',
        'Automated valve changeover',
        'For biogas purification'
      ]
    },
    {
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      name: 'H₂S Biogas Scrubber',
      tagline: 'Hydrogen sulfide treatment',
      image: '/images/airshuddhi/airshuddhi-h2s-biogas-scrubber.jpg',
      alt: 'Photograph of biogas scrubbing equipment shown on Airshuddhi’s official product page',
      source: 'https://www.airshuddhi.com/h2s-biogas-scrubber.php',
      description:
        'Airshuddhi lists an H₂S biogas scrubber for treating hydrogen sulfide in biogas.',
      specs: [
        { label: 'Product', value: 'Biogas scrubber' },
        { label: 'Treatment', value: 'Hydrogen sulfide' },
        { label: 'Company', value: 'Airshuddhi Engineers' },
        { label: 'Process area', value: 'Biogas treatment' }
      ],
      highlights: [
        'Airshuddhi Engineers product',
        'For biogas treatment',
        'Targets hydrogen sulfide',
        'Part of the published product range'
      ]
    },
    {
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      name: 'PSA Nitrogen & Oxygen Plants',
      tagline: 'Industrial gas generation',
      image: '/images/airshuddhi/airshuddhi-psa-nitrogen-gas-plant.jpg',
      alt: 'Photograph of an Airshuddhi PSA nitrogen plant from its official product page',
      source: 'https://www.airshuddhi.com/psa-nitrogen-gas-plant.php',
      description:
        'Airshuddhi lists PSA nitrogen plants and PSA/VPSA oxygen plants. Its nitrogen plant description identifies carbon molecular sieve (CMS) adsorption.',
      specs: [
        { label: 'Nitrogen process', value: 'PSA' },
        { label: 'Nitrogen adsorbent', value: 'Carbon molecular sieve' },
        { label: 'Oxygen systems', value: 'PSA and VPSA' },
        { label: 'Company', value: 'Airshuddhi Engineers' }
      ],
      highlights: [
        'Airshuddhi nitrogen plant offering',
        'PSA nitrogen generation',
        'CMS adsorption identified by the company',
        'PSA/VPSA oxygen plants also listed'
      ]
    }
  ];

  const current = technologies[selectedTech];

  return (
    <section
      id="technologies"
      style={{
        position: 'relative',
        backgroundColor: '#0D0F0E',
        color: '#F5F5F0',
        padding: '120px 48px',
        zIndex: 10,
        borderTop: '1px solid rgba(191, 197, 195, 0.12)'
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ maxWidth: '820px', marginBottom: '64px' }}>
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
            <Cpu size={14} color="#497D57" />
            Verified Industrial Technologies
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(34px, 4.5vw, 60px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              marginBottom: '20px'
            }}
          >
            DIGESTION, PURIFICATION & <br />
            <span style={{ color: '#497D57' }}>INDUSTRIAL GAS GENERATION</span>
          </h2>

          <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#BFC5C3' }}>
            Explore the specialized thermodynamic, biochemical, and adsorption technologies powering
            Uzzala Bio Energy’s anaerobic digestion infrastructure and Airshuddhi Engineers’ gas purification skids.
          </p>
        </div>

        {/* Technology Selector Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '20px',
            marginBottom: '40px',
            scrollbarWidth: 'none'
          }}
        >
          {technologies.map((t, index) => {
            const isSelected = selectedTech === index;
            return (
              <button
                key={index}
                onClick={() => setSelectedTech(index)}
                style={{
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 22px',
                  borderRadius: '12px',
                  border: isSelected
                    ? `1px solid ${t.companyColor}`
                    : '1px solid rgba(191, 197, 195, 0.15)',
                  background: isSelected ? 'rgba(21, 24, 23, 0.95)' : 'rgba(21, 24, 23, 0.4)',
                  color: isSelected ? '#FFFFFF' : '#BFC5C3',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isSelected ? `0 0 20px rgba(0,0,0,0.5)` : 'none'
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: t.companyColor
                  }}
                />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700 }}>{t.name}</div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: 'rgba(191, 197, 195, 0.65)'
                    }}
                  >
                    {t.company}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Technology Deep Dive Display */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            background: 'rgba(21, 24, 23, 0.85)',
            border: '1px solid rgba(191, 197, 195, 0.2)',
            borderRadius: '24px',
            padding: '48px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
          }}
        >
          {/* Authentic Equipment Image */}
          <div>
            <div style={{ position: 'relative' }}>
              <SourcedImage
                src={current.image}
                alt={current.alt}
                company={current.company}
                sourceUrl={current.source}
                style={{
                  height: '420px',
                  borderRadius: '16px',
                  border: '1px solid rgba(191, 197, 195, 0.25)'
                }}
                sizes="(max-width: 760px) 100vw, 48vw"
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(13, 15, 14, 0.85)',
                  border: `1px solid ${current.companyColor}`,
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  backdropFilter: 'blur(8px)'
                }}
              >
                {current.company}
              </div>
            </div>

            {/* Technical Highlights */}
            <div
              style={{
                marginTop: '24px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px'
              }}
            >
              {current.highlights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    fontSize: '12px',
                    color: '#BFC5C3',
                    background: 'rgba(13, 15, 14, 0.6)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(191, 197, 195, 0.1)'
                  }}
                >
                  <Check size={14} color={current.companyColor} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Narrative & Specs */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                color: current.companyColor,
                letterSpacing: '0.12em',
                marginBottom: '10px'
              }}
            >
              {current.tagline}
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '34px',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '20px',
                lineHeight: 1.15
              }}
            >
              {current.name}
            </h3>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#BFC5C3',
                marginBottom: '32px'
              }}
            >
              {current.description}
            </p>

            {/* Technical Specification Table */}
            <div
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid rgba(191, 197, 195, 0.15)',
                marginBottom: '32px'
              }}
            >
              {current.specs.map((spec, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '12px 18px',
                    background: idx % 2 === 0 ? 'rgba(28, 33, 31, 0.8)' : 'rgba(21, 24, 23, 0.8)',
                    borderBottom:
                      idx !== current.specs.length - 1 ? '1px solid rgba(191, 197, 195, 0.08)' : 'none',
                    fontSize: '13px'
                  }}
                >
                  <span style={{ color: 'rgba(191, 197, 195, 0.75)' }}>{spec.label}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      color: '#FFFFFF'
                    }}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '8px',
                background: current.companyColor,
                border: 'none',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'opacity 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <span>Inquire Technical Drawings</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
