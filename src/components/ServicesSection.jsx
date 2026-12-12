import React, { useState } from 'react';
import { Settings, CheckCircle2, ArrowRight, ShieldCheck, Cpu, HardHat, FileText, Wrench, Layers, Activity } from 'lucide-react';

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 'epc-solutions',
      title: 'Turnkey EPC Engineering & Project Execution',
      tagline: 'End-to-End Conception, Civil Erection & Commissioning',
      image: '/images/services/service-cbg-turnkey-epc.jpg',
      alt: 'Turnkey EPC Bio-CBG and Gas Plant Engineering',
      company: 'Uzzala Bio Energy & Airshuddhi',
      companyColor: '#497D57',
      description:
        'Complete Engineering, Procurement, and Construction (EPC) delivery for commercial Bio-CBG plants, anaerobic digesters, and gas processing complexes. We assume total single-point responsibility—from civil foundation and mechanical structural erection to piping, electrical instrumentation, and statutory grid integration.',
      deliverables: [
        'Detailed architectural, civil, structural, and piping design',
        'Turnkey equipment procurement, fabrication, and quality inspection',
        'Civil digestion tank construction and mechanical assembly',
        'Safety, environmental compliance, and plant commissioning'
      ],
      metric: 'Single-Point EPC Responsibility'
    },
    {
      id: 'feasibility-planning',
      title: 'Feedstock Analytics & Techno-Economic Feasibility',
      tagline: 'Laboratory Assay, Yield Modelling & Financial Sizing',
      image: '/images/services/service-feasibility-planning.jpg',
      alt: 'Project Planning and Feedstock Feasibility Analytics',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      description:
        'Before groundbreaking, our chemical and bio-process engineers analyze local organic biomass streams—measuring Total Solids (TS), Volatile Solids (VS), Carbon-to-Nitrogen (C:N) ratios, and Biochemical Methane Potential (BMP). We provide detailed financial models, CAPEX/OPEX forecasts, and sensitivity analyses.',
      deliverables: [
        'BMP (Biochemical Methane Potential) laboratory testing',
        'Multi-feed blending optimization (pressmud, straw, slurry)',
        'Techno-economic project viability reports (DPR)',
        'Carbon abatement and SATAT incentive qualification'
      ],
      metric: 'Optimized C:N & Solid Fraction Assay'
    },
    {
      id: 'digester-engineering',
      title: 'Digester Technology Selection & Engineering',
      tagline: 'CSTR vs. Arciplug® Plug-Flow Tailored to Feedstock',
      image: '/images/uzzala/uzzala-cstr-digester.jpg',
      alt: 'Anaerobic Digester Technology Selection and Engineering',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      description:
        'No two feedstocks are identical. We design and install the optimum anaerobic reactor system based on substrate dry-matter: Arciplug® Plug Flow Digesters for high-solids straw and pressmud (15–25% DM) with zero process water, or CSTR Digesters with draft-tube agitators for homogeneous slurries (8–12% DM).',
      deliverables: [
        'CSTR tanks with automated mechanical top/side draft agitators',
        'Arciplug® 17+ years proven horizontal dry plug-flow reactors',
        'Internal heating loops, heat exchangers, and insulation jackets',
        'Integrated double-membrane biological gas hoods'
      ],
      metric: '15% – 25% Dry Matter Plug-Flow Capability'
    },
    {
      id: 'gas-purification-upgrading',
      title: 'Gas Upgrading, PSA & Molecular Separation',
      tagline: 'High-Efficiency CO2 Stripping to >98.8% CH4',
      image: '/images/airshuddhi/airshuddhi-biogas-purification-plant.jpg',
      alt: 'Biogas Upgrading and PSA Molecular Separation Systems',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      description:
        'Airshuddhi manufactures dedicated twin-tower Pressure Swing Adsorption (PSA) units and hollow-fiber membrane skids engineered to strip CO2, moisture, and impurities from raw biogas. The resulting high-purity biomethane strictly complies with IS 16087 automotive fuel parameters with ultra-low methane slip (<1.5%).',
      deliverables: [
        'Twin-tower PSA skids with Carbon Molecular Sieves (CMS 3K)',
        'Automatic pneumatically operated high-cycle valves',
        'Capacities ranging from 50 Nm³/h up to 5,000 Nm³/h',
        'Online continuous CH4, CO2, O2, and moisture analyzers'
      ],
      metric: '50 to 5,000 Nm³/hr Industrial Scale'
    },
    {
      id: 'h2s-removal',
      title: 'Biological & Chemical H2S Removal Systems',
      tagline: 'Extreme Desulfurization to < 5 PPM (< 20 mg/m³)',
      image: '/images/airshuddhi/airshuddhi-h2s-biogas-scrubber.jpg',
      alt: 'H2S Biogas Desulfurization Scrubbing Columns',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      description:
        'Raw biogas frequently contains corrosive hydrogen sulfide (H2S) at concentrations up to 10,000 PPM. Our packed biological scrubbers and chemical iron-sponge reaction vessels strip H2S down to less than 5 PPM, shielding downstream booster compressors, pipelines, and engines from acid corrosion.',
      deliverables: [
        'High-efficiency biological trickling filter towers',
        'Chemical dry-bed desulfurization vessels',
        'Complete corrosion-resistant polymer and stainless construction',
        'Continuous differential pressure monitoring and auto-regeneration'
      ],
      metric: '> 99.0% Hydrogen Sulfide Reduction'
    },
    {
      id: 'automation-scada',
      title: 'Plant Automation, PLC & SCADA Integration',
      tagline: 'Centralized Digital Twin, Telemetry & Safety Logic',
      image: '/images/services/service-plant-automation.jpg',
      alt: 'Industrial Plant Automation and SCADA Control Systems',
      company: 'Airshuddhi & Uzzala',
      companyColor: '#10b981',
      description:
        'Industrial bio-refineries demand uninterrupted reliability. We integrate full PLC automated sequence logic, emergency pneumatic shutoff valves, gas safety flare automation, and remote SCADA monitoring dashboards so operators have real-time visibility into pressures, temperatures, and methane purity.',
      deliverables: [
        'Siemens / Allen-Bradley industrial PLC control architecture',
        'Automated pneumatic cycle programmers for PSA changeover',
        'Flameproof / explosion-proof ATEX/PESO instrumentation',
        'Cloud telemetry for remote monitoring and predictive diagnostics'
      ],
      metric: '24/7 Automated Unattended Safety'
    },
    {
      id: 'om-lifecycle',
      title: 'Operations & Maintenance (O&M) Support',
      tagline: 'Long-Term Facility Management & Yield Optimization',
      image: '/images/projects/airshuddhi-skid-installation-site.jpg',
      alt: 'Operations and Maintenance Lifecycle Plant Support',
      company: 'Uzzala Bio Energy & Airshuddhi',
      companyColor: '#497D57',
      description:
        'We provide complete lifecycle O&M contracts for renewable gas plants and industrial gas generators. Our certified field engineers manage microbial health, conduct routine valve inspections, replenish molecular sieves, and maximize plant uptime and gas monetization.',
      deliverables: [
        'Biological digester monitoring and micronutrient balancing',
        'Compressor, blower, and pump preventive maintenance',
        'Adsorbent media (CMS & Zeolite) testing and replenishment',
        'Emergency breakdown response and spare parts inventory'
      ],
      metric: 'Guaranteed Plant Uptime & Availability'
    },
    {
      id: 'fertilizer-systems',
      title: 'Organic Fertilizer (FOM & LFOM) Systems',
      tagline: 'Digestate Processing into Secondary Commercial Revenue',
      image: '/images/uzzala/uzzala-organic-bio-fertilizer.jpg',
      alt: 'Fermented Organic Manure and Liquid Fertilizer Systems',
      company: 'Uzzala Bio Energy',
      companyColor: '#497D57',
      description:
        'Anaerobic digestion produces a rich effluent containing all essential soil nutrients. We engineer complete solid-liquid separation, drying, granulation, and bottling systems to package solid Fermented Organic Manure (FOM) and Liquid FOM (LFOM) compliant with the Fertilizer Control Order (FCO).',
      deliverables: [
        'Screw-press and decanter centrifuge solid-liquid separators',
        'Rotary drum dryers and bio-fertilizer granulation lines',
        'Liquid fertilizer clarification, micro-filtration, and packaging',
        'Soil enrichment analytics (Organic Carbon, N-P-K, and micronutrients)'
      ],
      metric: 'Compliant with Fertilizer Control Order (FCO)'
    }
  ];

  const current = services[activeService];

  return (
    <section
      id="services"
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
            <HardHat size={14} color="#497D57" />
            Verified Industrial Services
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
            COMPREHENSIVE ENGINEERING <br />
            <span style={{ color: '#497D57' }}>FROM RAW BIOMASS TO PURIFIED GAS</span>
          </h2>

          <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#BFC5C3' }}>
            We provide verified, end-to-end engineering, manufacturing, and operational capabilities across the entire
            renewable energy and industrial gas lifecycle.
          </p>
        </div>

        {/* Editorial Layout: Left Navigation List + Right Large Photographic Feature */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(340px, 420px) 1fr',
            gap: '48px',
            alignItems: 'flex-start'
          }}
          className="services-grid"
        >
          {/* Left Column: Interactive Service Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {services.map((srv, idx) => {
              const isActive = activeService === idx;
              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveService(idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '18px 22px',
                    borderRadius: '12px',
                    border: isActive
                      ? `1px solid ${srv.companyColor}`
                      : '1px solid rgba(191, 197, 195, 0.12)',
                    background: isActive ? 'rgba(21, 24, 23, 0.95)' : 'rgba(21, 24, 23, 0.4)',
                    color: isActive ? '#FFFFFF' : '#BFC5C3',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    boxShadow: isActive ? '0 10px 25px rgba(0,0,0,0.4)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.12)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: isActive ? srv.companyColor : 'rgba(191, 197, 195, 0.5)',
                        fontWeight: 700
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>{srv.title}</div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: 'rgba(191, 197, 195, 0.65)',
                          fontFamily: 'var(--font-mono)',
                          marginTop: '2px'
                        }}
                      >
                        {srv.company}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    color={isActive ? srv.companyColor : 'rgba(191, 197, 195, 0.3)'}
                    style={{
                      transform: isActive ? 'translateX(4px)' : 'none',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Large Photographic Showcase & Engineering Scope */}
          <div
            style={{
              background: 'rgba(21, 24, 23, 0.9)',
              border: '1px solid rgba(191, 197, 195, 0.2)',
              borderRadius: '24px',
              overflow: 'hidden',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
            }}
          >
            {/* Real Industrial Header Photograph */}
            <div style={{ position: 'relative', height: '360px', overflow: 'hidden' }}>
              <img
                src={current.image}
                alt={current.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(21, 24, 23, 1) 0%, rgba(21, 24, 23, 0.1) 60%)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  display: 'flex',
                  gap: '8px'
                }}
              >
                <span
                  style={{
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
                </span>
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    background: 'rgba(13, 15, 14, 0.85)',
                    border: '1px solid rgba(191, 197, 195, 0.2)',
                    color: '#8be0a0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  {current.metric}
                </span>
              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '32px',
                  right: '32px'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px',
                    color: current.companyColor,
                    letterSpacing: '0.1em',
                    marginBottom: '6px'
                  }}
                >
                  {current.tagline}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '28px',
                    fontWeight: 800,
                    color: '#FFFFFF'
                  }}
                >
                  {current.title}
                </h3>
              </div>
            </div>

            {/* Detailed Engineering Text & Deliverables */}
            <div style={{ padding: '36px 40px 44px' }}>
              <p
                style={{
                  fontSize: '15px',
                  lineHeight: 1.8,
                  color: '#BFC5C3',
                  marginBottom: '32px'
                }}
              >
                {current.description}
              </p>

              <div style={{ marginBottom: '36px' }}>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '16px'
                  }}
                >
                  Key Engineering Deliverables:
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '14px'
                  }}
                >
                  {current.deliverables.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        background: 'rgba(13, 15, 14, 0.65)',
                        padding: '14px 18px',
                        borderRadius: '10px',
                        border: '1px solid rgba(191, 197, 195, 0.12)',
                        fontSize: '13px',
                        color: '#F5F5F0',
                        lineHeight: 1.5
                      }}
                    >
                      <CheckCircle2 size={16} color={current.companyColor} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Link */}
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
                <span>Request Scope of Work & Proposal</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .services-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
