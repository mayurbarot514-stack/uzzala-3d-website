import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Activity, Flame, ShieldAlert, Cpu, Wind, Layers } from 'lucide-react';

export default function TechnologyJourneySection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      stepNumber: '01',
      title: 'ORGANIC FEEDSTOCK PREPARATION',
      subtitle: 'Conditioning Agro-Residue, Pressmud & Biomass',
      responsible: 'Uzzala Bio Energy Solutions',
      companyColor: '#497D57',
      image: '/images/uzzala/uzzala-pressmud-biomass-feed.jpg',
      alt: 'Raw Organic Feedstock Preparation and Conditioning',
      description:
        'The journey begins with sustainable feedstock collection: crop residues, paddy straw, sugar mill pressmud, livestock manure, and Napier grass. Materials are conditioned, shredded, and blended to achieve optimal solids ratio before anaerobic induction.',
      keyMetrics: [
        { label: 'Feedstock Dry Matter', value: '15% – 25% (Plug Flow) / 8% – 12% (CSTR)' },
        { label: 'Feed Rate Control', value: 'Automated Hydraulic Screw Feeder' },
        { label: 'Environmental Impact', value: 'Zero Open-Field Stubble Burning' }
      ],
      processFlow: 'Raw Biomass → Shredding & Homogenization → Slurry Feeder'
    },
    {
      stepNumber: '02',
      title: 'ANAEROBIC DIGESTION & BIOGAS GENERATION',
      subtitle: 'Microbial Methanogenesis inside CSTR & Plug Flow Tanks',
      responsible: 'Uzzala Bio Energy Solutions',
      companyColor: '#497D57',
      image: '/images/uzzala/uzzala-anaerobic-digester-tank.jpg',
      alt: 'Anaerobic Digestion in CSTR and Arciplug Plug Flow Tanks',
      description:
        'In oxygen-deprived digestion vessels, consortia of hydrolytic, acidogenic, and methanogenic microbes digest the substrate. Under mesophilic (37°C) or thermophilic (55°C) conditions, raw biogas (~60% CH4, 38% CO2, trace H2S) is continuously produced alongside nutrient-rich digestate.',
      keyMetrics: [
        { label: 'Methane In-Gas Yield', value: '55% – 65% CH4 Raw Concentration' },
        { label: 'Digestion Technology', value: 'Arciplug® Plug Flow / CSTR with Agitation' },
        { label: 'Valuable Sub-Product', value: 'FOM & LFOM Organic Bio-Fertilizer' }
      ],
      processFlow: 'Organic Slurry → Microbial Methanogenesis → Raw Biogas + Digestate'
    },
    {
      stepNumber: '03',
      title: 'GAS CLEANING & H2S DESULFURIZATION',
      subtitle: 'Biological & Chemical Scrubbing to < 5 PPM',
      responsible: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      image: '/images/airshuddhi/airshuddhi-h2s-biogas-scrubber.jpg',
      alt: 'H2S Biogas Desulfurization Scrubbing Column',
      description:
        'Raw biogas carries high concentrations of hydrogen sulfide (H2S), often exceeding 2,000–8,000 PPM, which creates destructive sulfuric acid if unscrubbed. Airshuddhi’s biological packed columns and chemical desulfurization units strip H2S down to less than 5 PPM (<20 mg/m³).',
      keyMetrics: [
        { label: 'H2S Reduction', value: '> 99.0% Desulfurization Efficiency' },
        { label: 'Outlet H2S Level', value: '< 5 PPM (< 20 mg/m³ IS 16087)' },
        { label: 'Downstream Shield', value: '100% Protection for Compressors & Engines' }
      ],
      processFlow: 'Raw Biogas → Moisture Knockout → H2S Scrubber Column → Sweetened Gas'
    },
    {
      stepNumber: '04',
      title: 'GAS UPGRADING & MOLECULAR SEPARATION',
      subtitle: 'PSA / Membrane Carbon Molecular Sieve Upgrading to >98.8%',
      responsible: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      image: '/images/airshuddhi/airshuddhi-biogas-purification-plant.jpg',
      alt: 'PSA Molecular Sieve Biogas Upgrading Plant',
      description:
        'Sweetened gas enters Airshuddhi’s twin-tower Pressure Swing Adsorption (PSA) system packed with Carbon Molecular Sieves (CMS 3K). Through an automated 5-step pressure swing cycle, CO2 and moisture molecules are selectively adsorbed, elevating methane purity to 98.8%+ with minimal methane slip (<1.5%).',
      keyMetrics: [
        { label: 'Final Methane Purity', value: '98.5% – 99.2% CH4 Purity' },
        { label: 'Residual CO2', value: '< 1.0% to 2.0% Maximum' },
        { label: 'National Standard', value: 'Strictly Compliant with IS 16087:2016' }
      ],
      processFlow: 'Sweet Gas → 5-Step PSA Adsorption → Pure Bio-Methane (>98.8% CH4)'
    },
    {
      stepNumber: '05',
      title: 'HIGH-PRESSURE COMPRESSION & CASCADE BOTTLING',
      subtitle: '250 BAR CNG Boosting, Storage & Clean Fuel Dispensing',
      responsible: 'Airshuddhi Engineers & Uzzala',
      companyColor: '#10b981',
      image: '/images/airshuddhi/airshuddhi-cng-booster-compressor.jpg',
      alt: 'CNG Booster Compressor and Cascade Bottling Plant',
      description:
        'The purified bio-methane is compressed via multi-stage reciprocating booster compressors up to 250 BAR working pressure. It is fed into mobile cascade trailers or piped to automotive dispensing stations as Bio-CNG / CBG, serving as a clean green alternative to diesel and fossil CNG.',
      keyMetrics: [
        { label: 'Compressor Working Pressure', value: '200 to 250 BAR Working Pressure' },
        { label: 'Gas Dispensing', value: 'Automotive Cascade & Commercial Dispensers' },
        { label: 'Carbon Abatement', value: '100% Fossil-Free CO2 Neutral Fuel' }
      ],
      processFlow: 'Purified Methane → 250 BAR Compression → Cascade Bottling & Vehicle Dispensing'
    }
  ];

  const current = steps[activeStep];

  return (
    <section
      id="tech-journey"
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
            <Activity size={14} color="#497D57" />
            Interactive Engineering Flow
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
            HOW THE TECHNOLOGY WORKS: <br />
            <span style={{ color: '#497D57' }}>THE 5-STEP RENEWABLE GAS JOURNEY</span>
          </h2>

          <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#BFC5C3' }}>
            Follow the continuous scientific transformation of organic agricultural residues through anaerobic
            digestion, desulfurization scrubbing, molecular PSA upgrading, and 250 BAR cascade bottling.
          </p>
        </div>

        {/* 5-Step Progress Timeline Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '12px',
            marginBottom: '48px',
            overflowX: 'auto',
            paddingBottom: '8px'
          }}
          className="timeline-progress"
        >
          {steps.map((s, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = activeStep > idx;
            return (
              <button
                key={s.stepNumber}
                onClick={() => setActiveStep(idx)}
                style={{
                  background: isActive ? 'rgba(21, 24, 23, 0.95)' : 'rgba(21, 24, 23, 0.4)',
                  border: isActive
                    ? `1px solid ${s.companyColor}`
                    : '1px solid rgba(191, 197, 195, 0.15)',
                  borderRadius: '12px',
                  padding: '16px 14px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  minWidth: '180px'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: isActive ? s.companyColor : isCompleted ? '#497D57' : 'transparent'
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: isActive ? s.companyColor : 'rgba(191, 197, 195, 0.6)'
                    }}
                  >
                    STEP {s.stepNumber}
                  </span>
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: isActive ? s.companyColor : 'rgba(191, 197, 195, 0.3)'
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: isActive ? '#FFFFFF' : '#BFC5C3',
                    lineHeight: 1.3
                  }}
                >
                  {s.title.split(' ')[0]} {s.title.split(' ')[1]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Feature Box */}
        <div
          className="technology-journey-feature step-feature-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(380px, 1.1fr) 1fr',
            gap: '56px',
            alignItems: 'center',
            background: 'rgba(21, 24, 23, 0.85)',
            border: `1px solid rgba(191, 197, 195, 0.2)`,
            borderRadius: '24px',
            padding: '48px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
          }}
        >
          {/* Left Column: Authentic Photography & Process Flow */}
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
                  border: `1px solid ${current.companyColor}`,
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  backdropFilter: 'blur(8px)'
                }}
              >
                {current.responsible}
              </div>
            </div>

            {/* Process Pipeline Micro-Flow */}
            <div
              style={{
                marginTop: '20px',
                padding: '14px 18px',
                borderRadius: '10px',
                background: 'rgba(13, 15, 14, 0.7)',
                border: '1px solid rgba(191, 197, 195, 0.14)',
                fontSize: '12px',
                color: '#BFC5C3',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <span style={{ color: current.companyColor, fontWeight: 700 }}>STAGE FLOW: </span>
              {current.processFlow}
            </div>
          </div>

          {/* Right Column: Step Technical Breakdown */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px',
                borderRadius: '6px',
                background: 'rgba(73, 125, 87, 0.15)',
                color: current.companyColor,
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                marginBottom: '12px'
              }}
            >
              PHASE {current.stepNumber} // 05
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
                fontWeight: 600,
                color: 'rgba(191, 197, 195, 0.8)',
                marginBottom: '20px'
              }}
            >
              {current.subtitle}
            </div>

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

            {/* Key Technical Parameters */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
              {current.keyMetrics.map((km, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: 'rgba(13, 15, 14, 0.65)',
                    border: '1px solid rgba(191, 197, 195, 0.1)',
                    fontSize: '13px'
                  }}
                >
                  <span style={{ color: 'rgba(191, 197, 195, 0.7)' }}>{km.label}:</span>
                  <span style={{ color: '#FFFFFF', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                    {km.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Step Controls */}
            <div style={{ display: 'flex', gap: '14px' }}>
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                style={{
                  padding: '12px 20px',
                  borderRadius: '8px',
                  background: 'rgba(13, 15, 14, 0.8)',
                  border: '1px solid rgba(191, 197, 195, 0.2)',
                  color: activeStep === 0 ? 'rgba(191, 197, 195, 0.3)' : '#FFFFFF',
                  cursor: activeStep === 0 ? 'not-allowed' : 'pointer',
                  fontSize: '13px',
                  fontWeight: 600
                }}
              >
                Previous Stage
              </button>
              <button
                disabled={activeStep === steps.length - 1}
                onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
                style={{
                  padding: '12px 24px',
                  borderRadius: '8px',
                  background: current.companyColor,
                  border: 'none',
                  color: '#FFFFFF',
                  cursor: activeStep === steps.length - 1 ? 'not-allowed' : 'pointer',
                  fontSize: '13px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>Next Stage</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .step-feature-grid {
            grid-template-columns: 1fr !important;
          }
          .timeline-progress {
            grid-template-columns: repeat(5, minmax(140px, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
