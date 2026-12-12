import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';

const stages = [
    {
      index: 1,
      id: 's1',
      name: 'RAW MATERIAL INTAKE',
      description: 'Agricultural residues and organic feedstock enter the plant.',
      unit: 'Feedstock Ingestion Pit',
      range: [0.0, 0.2],
      targetScroll: 0.15,
      chemistry: 'Biomass & Organic Waste',
      specs: 'Agricultural Residue, Straw & Pressmud',
      company: 'Uzzala Bio Energy'
    },
    {
      index: 2,
      id: 's2',
      name: 'WASTE PREPARATION',
      description: 'Feedstock is sized, blended, and conditioned for digestion.',
      unit: 'Dual-Shaft Shredder & Slurry Mixer',
      range: [0.2, 0.3],
      targetScroll: 0.25,
      chemistry: 'Substrate Homogenization',
      specs: '15% – 25% Solids Sizing & Blending',
      company: 'Uzzala Bio Energy'
    },
    {
      index: 3,
      id: 's3',
      name: 'ANAEROBIC DIGESTION',
      description: 'Microbes convert prepared biomass into methane-rich biogas.',
      unit: 'CSTR / Arciplug® Digester Tank',
      range: [0.3, 0.4],
      targetScroll: 0.35,
      chemistry: 'Microbial Methanogenesis → CH4 + CO2',
      specs: 'Mesophilic (37°C) & Thermophilic (55°C)',
      company: 'Uzzala Bio Energy'
    },
    {
      index: 4,
      id: 's4',
      name: 'RAW BIOGAS COLLECTION',
      description: 'A stainless-steel manifold carries gas from the digesters.',
      unit: 'Stainless Steel Overhead Manifold',
      range: [0.4, 0.5],
      targetScroll: 0.45,
      chemistry: 'Raw Gas: ~60% CH4, 38% CO2, H2S',
      specs: 'Isolation Valves & Moisture Drips',
      company: 'Airshuddhi & Uzzala'
    },
    {
      index: 5,
      id: 's5',
      name: 'DESULFURIZATION',
      description: 'Scrubbing removes hydrogen sulfide and condensate from the gas.',
      unit: 'Biological Trickling Scrubber Column',
      range: [0.5, 0.6],
      targetScroll: 0.55,
      chemistry: 'H2S Extraction: 10,000 PPM → <5 PPM',
      specs: '>99.0% Desulfurization Efficiency',
      company: 'Airshuddhi Engineers'
    },
    {
      index: 6,
      id: 's6',
      name: 'PSA GAS PURIFICATION',
      description: 'Pressure-swing adsorption separates CO₂ to enrich biomethane.',
      unit: 'Twin-Tower PSA (CMS 3K) Skid',
      range: [0.6, 0.7],
      targetScroll: 0.65,
      chemistry: 'CO2 Adsorption → Pure Methane (>98.8%)',
      specs: 'Compliant with IS 16087 Automotive Norms',
      company: 'Airshuddhi Engineers'
    },
    {
      index: 7,
      id: 's7',
      name: 'BIOMETHANE COMPRESSION',
      description: 'A multi-stage booster raises purified gas to storage pressure.',
      unit: 'Multi-Stage 250 BAR Booster Compressor',
      range: [0.7, 0.8],
      targetScroll: 0.75,
      chemistry: 'Gas Densification for Storage & Logistics',
      specs: '200 to 250 BAR Working Pressure',
      company: 'Airshuddhi Engineers'
    },
    {
      index: 8,
      id: 's8',
      name: 'CBG STORAGE & BOTTLING',
      description: 'Compressed biomethane is stored in cascades for dispatch.',
      unit: 'Cascade Cylinder Trailer & Dispenser',
      range: [0.8, 0.9],
      targetScroll: 0.85,
      chemistry: '100% Fossil-Free Green Transport Fuel',
      specs: 'Automotive Refueling & Cascade Distribution',
      company: 'Airshuddhi & Uzzala'
    },
    {
      index: 9,
      id: 's9',
      name: 'FINAL PRODUCT REVEAL',
      description: 'Finished Bio-CBG and nutrient-rich digestate complete the cycle.',
      unit: 'Bio-CBG Dispatch & Circular Fertilizer Stream',
      range: [0.9, 1.0],
      targetScroll: 0.95,
      chemistry: 'Renewable methane for transport and clean energy',
      specs: 'FOM & LFOM return nutrients to agricultural soils',
      company: 'Uzzala Bio Energy & Airshuddhi Engineers'
    }
  ];

export default function ProductionHUD({ subscribeToProgress, onStageJump }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(
    () => subscribeToProgress(setScrollProgress),
    [subscribeToProgress],
  );

  if (scrollProgress > 0.98) return null;

  const currentStageIndex = Math.min(
    Math.max(
      stages.findIndex((s) => scrollProgress >= s.range[0] && scrollProgress <= s.range[1]),
      0
    ),
    stages.length - 1
  );
  const current = stages[currentStageIndex];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '96px 40px 32px'
      }}
      className="production-hud"
    >
      {/* TOP PRODUCTION HUD BAR */}
      <div
        className="production-hud__top"
        style={{
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '24px'
        }}
      >
        {/* Left: Active Stage Live Readout Card */}
        <div
          className="production-hud__card"
          style={{
            pointerEvents: 'auto',
            background: 'rgba(15, 18, 17, 0.88)',
            border: '1px solid rgba(191, 197, 195, 0.25)',
            borderRadius: '16px',
            padding: '18px 24px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
            maxWidth: '440px'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 10px',
                borderRadius: '9999px',
                background: 'rgba(73, 125, 87, 0.2)',
                color: '#8be0a0',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#497D57',
                  boxShadow: '0 0 8px #5ea170'
                }}
              />
              STAGE 0{current.index} OF 09
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                color: 'rgba(191, 197, 195, 0.65)'
              }}
            >
              {current.company}
            </span>
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
              marginBottom: '4px'
            }}
          >
            {current.name}
          </h3>

          <p className="production-hud__description">{current.description}</p>

          <div
            style={{
              fontSize: '12px',
              color: '#497D57',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              marginBottom: '10px'
            }}
          >
            EQUIPMENT: {current.unit}
          </div>

          <div
            className="production-hud__process-details"
            style={{
              fontSize: '12px',
              color: '#BFC5C3',
              lineHeight: 1.5,
              paddingTop: '8px',
              borderTop: '1px solid rgba(191, 197, 195, 0.12)'
            }}
          >
            <div>
              <strong style={{ color: '#FFFFFF' }}>Process:</strong> {current.chemistry}
            </div>
            <div style={{ marginTop: '3px', fontSize: '11px', color: 'rgba(191, 197, 195, 0.75)' }}>
              {current.specs}
            </div>
          </div>
        </div>

        {/* Right: Quick Stage Navigation Pills */}
        <div
          className="production-hud__stage-nav hidden-mobile"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            alignItems: 'flex-end'
          }}
        >
          <div
            className="production-hud__breadcrumb"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'rgba(191, 197, 195, 0.6)',
              letterSpacing: '0.12em',
              marginBottom: '4px'
            }}
          >
            PRODUCTION STAGES (CLICK TO JUMP)
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '420px' }}>
            {stages.map((s, idx) => {
              const isCurrent = currentStageIndex === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => onStageJump && onStageJump(s.targetScroll)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: isCurrent
                      ? '1px solid #497D57'
                      : '1px solid rgba(191, 197, 195, 0.15)',
                    background: isCurrent ? '#497D57' : 'rgba(15, 18, 17, 0.75)',
                    color: isCurrent ? '#FFFFFF' : '#BFC5C3',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: isCurrent ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  0{s.index}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM JOURNEY PROGRESS BAR */}
      <div
        className="production-hud__progress"
        style={{
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          pointerEvents: 'auto'
        }}
      >
        <div
          className="production-hud__progress-card"
          style={{
            background: 'rgba(15, 18, 17, 0.82)',
            border: '1px solid rgba(191, 197, 195, 0.18)',
            borderRadius: '12px',
            padding: '12px 20px',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px'
          }}
        >
          {/* Production Flow Breadcrumb */}
          <div
            className="production-hud__breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
              color: '#BFC5C3',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ color: '#497D57', fontWeight: 700 }}>PRODUCTION CYCLE:</span>
            <span>RAW BIOMASS</span>
            <ChevronRight size={12} color="#497D57" />
            <span>SHREDDING</span>
            <ChevronRight size={12} color="#497D57" />
            <span>DIGESTER</span>
            <ChevronRight size={12} color="#497D57" />
            <span>H2S CLEANING</span>
            <ChevronRight size={12} color="#497D57" />
            <span>PSA UPGRADING</span>
            <ChevronRight size={12} color="#497D57" />
            <span style={{ color: '#8be0a0', fontWeight: 700 }}>BIO-CBG (250 BAR)</span>
          </div>

          {/* Scroll Progress Readout */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'rgba(191, 197, 195, 0.7)',
              flexShrink: 0
            }}
          >
            CAMERA SCROLL: {(scrollProgress * 100).toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}
