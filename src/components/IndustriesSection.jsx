import React, { useState } from 'react';
import { Layers, ShieldCheck, ArrowUpRight, Flame, Wind, Sparkles, Building2, Factory } from 'lucide-react';

export default function IndustriesSection() {
  const [activeTab, setActiveTab] = useState(0);

  const industries = [
    {
      id: 'automotive-cbg',
      title: 'Automotive & Bio-CBG Vehicle Fuel',
      subtitle: '100% Fossil-Free Compressed Biogas for Transport Networks',
      image: '/images/industries/industry-automotive-cbg.jpg',
      alt: 'Automotive and Bio-CBG Vehicle Fuel Industry Applications',
      provider: 'Uzzala Bio Energy & Airshuddhi',
      providerColor: '#497D57',
      description:
        'We engineer complete Bio-CBG production, PSA gas upgrading, and 250 BAR cascade bottling stations. The resulting bio-methane strictly satisfies the Ministry of Petroleum and Natural Gas (MoPNG) and Bureau of Indian Standards IS 16087:2016 specifications, powering CNG buses, commercial trucks, and passenger vehicles with zero carbon emission penalty.',
      points: [
        'Direct drop-in replacement for fossil CNG with identical calorific value',
        'Zero modifications required to standard vehicle CNG engine systems',
        'Qualifies for national SATAT initiative commercial off-take agreements',
        'Distributed via retail city gas networks and mobile cascade trailers'
      ]
    },
    {
      id: 'chemical-petrochem',
      title: 'Chemical & Petrochemical Processing',
      subtitle: 'Inert Gas Purging, Tank Blanketing & Explosion Prevention',
      image: '/images/industries/industry-chemical.jpg',
      alt: 'Chemical and Petrochemical Industrial Inert Gas Systems',
      provider: 'Airshuddhi Engineers',
      providerColor: '#60a5fa',
      description:
        'Continuous on-site nitrogen generation plants delivering reliable inert gas barriers. Designed for chemical reactors, solvent storage tank blanketing, flare header purging, and hydrocarbon line clearance, permanently preventing combustible vapor-air mixtures from igniting.',
      points: [
        'Suppresses VOC evaporation and moisture ingress in storage vessels',
        'Eliminates explosion hazards during volatile chemical synthesis',
        'Continuous unmonitored 24/7 on-site nitrogen supply at 6 to 150 kg/cm²g',
        'Dew point suppression down to (-)40°C to (-)80°C eliminates condensation'
      ]
    },
    {
      id: 'food-packaging',
      title: 'Food Processing & MAP Packaging',
      subtitle: 'Modified Atmosphere Packaging for Extended Shelf Life',
      image: '/images/industries/industry-food-packaging.jpg',
      alt: 'Food Processing and Nitrogen Packaging Applications',
      provider: 'Airshuddhi Engineers',
      providerColor: '#60a5fa',
      description:
        'Food and snack processors rely on Airshuddhi’s PSA nitrogen generators to displace atmospheric oxygen and moisture inside food packaging. Inhibits lipid oxidation, preserves crispness, and prevents microbial spoilage in snack foods, dry fruits, dairy, and edible oil bottling.',
      points: [
        'High-purity nitrogen (99.5% to 99.99%) prevents rancidity in fats & oils',
        'Cushions delicate snacks during transport, reducing mechanical breakage',
        'Substantially cuts operating costs compared to liquid nitrogen dewar deliveries',
        'Zero chemical preservatives required to maintain fresh food quality'
      ]
    },
    {
      id: 'pharmaceuticals',
      title: 'Pharmaceuticals & Biotechnology',
      subtitle: 'Ultra-Pure Inert Blanketing with Deoxo Catalytic Units',
      image: '/images/industries/industry-pharmaceutical.jpg',
      alt: 'Pharmaceutical Ultra-Pure Nitrogen Applications',
      provider: 'Airshuddhi Engineers',
      providerColor: '#60a5fa',
      description:
        'Pharmaceutical active ingredient (API) synthesis, lyophilization, and sterile vial filling require nitrogen with near-zero oxygen presence. Airshuddhi integrates palladium deoxo reactors that reduce residual oxygen down to 3 PPM, meeting rigorous GMP and pharmacopeia standards.',
      points: [
        'Oxygen levels suppressed to < 3 PPM for oxidation-sensitive APIs',
        'Inert transfer of sterile powders, dry parenterals, and liquid biologics',
        'Stainless steel ASME surge vessels and multi-stage particulate filtration',
        'Autonomous sequence validation and complete digital audit trail logging'
      ]
    },
    {
      id: 'metallurgical-heat-treatment',
      title: 'Metallurgical & Heat Treatment Furnaces',
      subtitle: 'Oxygen-Free Annealing, Sintering & Tempering Atmospheres',
      image: '/images/industries/industry-metallurgical.jpg',
      alt: 'Metallurgical Heat Treatment Nitrogen Applications',
      provider: 'Airshuddhi Engineers',
      providerColor: '#60a5fa',
      description:
        'Steel, copper, and specialty alloy manufacturers employ our DX-model nitrogen plants for furnace atmospheres. Provides completely oxygen-free nitrogen (O2 < 1 PPM) with controlled 0.5–1% hydrogen reducing constituent to ensure mirror-finish bright annealing without scale or decarburization.',
      points: [
        'Bright annealing, hardening, and brazing with zero surface scale',
        'Eliminates expensive endothermic gas generators and cracked ammonia setups',
        'Precise mass flow regulation matching dynamic furnace cycle demands',
        'Substantial cost reduction per ton of heat-treated metal alloy'
      ]
    },
    {
      id: 'agriculture-circular',
      title: 'Agriculture & Circular Bio-Economy',
      subtitle: 'Stubble Burning Mitigation & Organic Soil Remineralization',
      image: '/images/industries/industry-agriculture-biomass.jpg',
      alt: 'Agricultural Biomass Valorization and Organic Fertilizer Production',
      provider: 'Uzzala Bio Energy Solutions',
      providerColor: '#497D57',
      description:
        'Uzzala connects Indian farmers directly into the renewable energy value chain. By purchasing paddy straw, Napier grass, and cattle manure, we eliminate open-field stubble burning across North India and return nutrient-rich organic bio-fertilizer (FOM & LFOM) to remineralize depleted soils.',
      points: [
        'Turns crop stubble from an environmental crisis into a commercial cash crop',
        'Provides farmers with affordable high-NPK Fermented Organic Manure (FOM)',
        'Enhances soil moisture retention and microbiological fertility',
        'Full compliance with the Fertilizer Control Order (FCO) standards'
      ]
    },
    {
      id: 'industrial-thermal-power',
      title: 'Industrial Boilers & Thermal Energy',
      subtitle: 'Renewable Bio-Methane Replacing Heavy Fuel Oil & Coal',
      image: '/images/industries/industry-industrial-energy.jpg',
      alt: 'Industrial Boilers and Renewable Thermal Energy Applications',
      provider: 'Uzzala Bio Energy & Airshuddhi',
      providerColor: '#497D57',
      description:
        'Industrial facilities, textile mills, cement kilns, and food factories transition their thermal energy demands from imported furnace oil, diesel, and coal to on-site purified bio-methane. Eliminates heavy sulfur and carbon particulate emissions while slashing industrial carbon footprints.',
      points: [
        'High combustion efficiency with near-zero particulate emissions',
        'Replaces expensive diesel, LPG, and heavy fuel oil in industrial burners',
        'Shields enterprises from volatile international fossil fuel import spikes',
        'Earns valuable green enterprise credits and carbon offset certificates'
      ]
    }
  ];

  const current = industries[activeTab];

  return (
    <section
      id="industries"
      style={{
        position: 'relative',
        backgroundColor: '#111413',
        color: '#F5F5F0',
        padding: '120px 48px',
        zIndex: 10,
        borderTop: '1px solid rgba(191, 197, 195, 0.12)'
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ maxWidth: '840px', marginBottom: '64px' }}>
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
            <Factory size={14} color="#497D57" />
            Verified Industrial Applications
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
            ENGINEERED SOLUTIONS <br />
            <span style={{ color: '#497D57' }}>ACROSS CRITICAL INDUSTRIAL SECTORS</span>
          </h2>

          <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#BFC5C3' }}>
            From clean automotive transportation to sterile pharmaceutical blanketing and metallurgical heat treatment,
            our renewable gas and molecular separation systems serve vital commercial industries.
          </p>
        </div>

        {/* Tab Badges */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '16px',
            marginBottom: '40px',
            scrollbarWidth: 'none'
          }}
        >
          {industries.map((ind, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(idx)}
                style={{
                  flexShrink: 0,
                  padding: '12px 20px',
                  borderRadius: '10px',
                  border: isActive
                    ? `1px solid ${ind.providerColor}`
                    : '1px solid rgba(191, 197, 195, 0.15)',
                  background: isActive ? 'rgba(21, 24, 23, 0.95)' : 'rgba(21, 24, 23, 0.4)',
                  color: isActive ? '#FFFFFF' : '#BFC5C3',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {ind.title.split('&')[0].trim()}
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase (Editorial Split-Screen) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(420px, 1.1fr) 1fr',
            gap: '56px',
            alignItems: 'center',
            background: 'rgba(21, 24, 23, 0.85)',
            border: '1px solid rgba(191, 197, 195, 0.2)',
            borderRadius: '24px',
            padding: '48px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
          }}
          className="industry-feature-grid"
        >
          {/* Real Industry Photograph */}
          <div>
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid rgba(191, 197, 195, 0.2)',
                position: 'relative'
              }}
            >
              <img
                src={current.image}
                alt={current.alt}
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(13, 15, 14, 0.85)',
                  border: `1px solid ${current.providerColor}`,
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  backdropFilter: 'blur(8px)'
                }}
              >
                {current.provider}
              </div>
            </div>
          </div>

          {/* Industry Technical Breakdown */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: current.providerColor,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '10px'
              }}
            >
              INDUSTRIAL APPLICATION
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '32px',
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.15,
                marginBottom: '10px'
              }}
            >
              {current.title}
            </h3>

            <div
              style={{
                fontSize: '14px',
                color: 'rgba(191, 197, 195, 0.8)',
                marginBottom: '22px',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {current.subtitle}
            </div>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: '#BFC5C3',
                marginBottom: '28px'
              }}
            >
              {current.description}
            </p>

            {/* Key Advantages */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
              {current.points.map((pt, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '13px',
                    color: '#F5F5F0',
                    lineHeight: 1.5
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: current.providerColor,
                      marginTop: '7px',
                      flexShrink: 0
                    }}
                  />
                  <span>{pt}</span>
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
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '8px',
                background: current.providerColor,
                border: 'none',
                color: '#FFFFFF',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <span>Consult Application Engineers</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .industry-feature-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
