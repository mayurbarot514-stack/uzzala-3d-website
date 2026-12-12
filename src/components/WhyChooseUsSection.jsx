import React from 'react';
import { ShieldCheck, Award, CheckCircle2, Cpu, Wrench, Globe2, Activity, Zap, Factory, Wind } from 'lucide-react';

export default function WhyChooseUsSection() {
  const pillars = [
    {
      icon: <Cpu size={24} color="#497D57" />,
      title: 'Complete Integrated Gas Ecosystem',
      subtitle: 'Feedstock to Digestion to Gas Bottling',
      description:
        'Rather than dealing with fragmented subcontractors, our alliance unites Uzzala Bio Energy’s turnkey EPC digester construction with Airshuddhi Engineers’ high-pressure PSA gas purification skids, ensuring seamless mechanical and chemical compatibility.',
      metric: 'End-to-End Single Point Delivery'
    },
    {
      icon: <Activity size={24} color="#497D57" />,
      title: 'Multiple Digester Technologies (Plug Flow & CSTR)',
      subtitle: '17+ Years Proven Arciplug® Heritage',
      description:
        'We tailor reactor physics to your actual feedstock: Arciplug® Plug Flow Digesters for high-solids crop residue and pressmud (15–25% DM) with zero water addition, alongside CSTR digesters for liquid slurries and distillery effluents.',
      metric: 'Zero Process Water Demand in Dry Digestion'
    },
    {
      icon: <Wind size={24} color="#60a5fa" />,
      title: 'Precision Gas Upgrading & < 5 PPM H2S Scrubbing',
      subtitle: 'Strict IS 16087 Automotive Fuel Standard',
      description:
        'Airshuddhi’s 5-step PSA purification modules equipped with Carbon Molecular Sieves (CMS 3K) strip CO2 to elevate methane purity to 98.8%+, while biological desulfurizers reduce H2S to < 5 PPM, safeguarding compressors and engines.',
      metric: '98.5% – 99.2% Pure Methane Output'
    },
    {
      icon: <Zap size={24} color="#60a5fa" />,
      title: 'Ultra-Pure Nitrogen with 3 PPM Deoxo Catalysts',
      subtitle: '1 to 1,000 Nm³/hr On-Site Industrial Gas',
      description:
        'For metallurgical furnaces, chemical blanketing, and pharmaceutical manufacturing, Airshuddhi manufactures on-site PSA nitrogen generators delivering up to 99.999% purity, with optional palladium deoxo reactors suppressing residual oxygen to 3 PPM.',
      metric: 'Up to 99.999% N2 & < 3 PPM O2'
    },
    {
      icon: <Factory size={24} color="#497D57" />,
      title: 'Proven Multi-State Execution Footprint',
      subtitle: 'Operational Installations Across India',
      description:
        'With commercial plants executed in Uttar Pradesh (6 TPD Dry Digestion in Jansath, Muzaffarnagar), Karnataka (6 TPD Pressmud CSTR in Gulbarga), Maharashtra, Gujarat, Kerala, and Madhya Pradesh, we bring proven on-the-ground project execution expertise.',
      metric: 'Active Installations in 5+ Major States'
    },
    {
      icon: <ShieldCheck size={24} color="#10b981" />,
      title: 'Strict EHS, ASME & FCO Quality Protocols',
      subtitle: 'Full Regulatory & Environmental Compliance',
      description:
        'From ASME Section VIII pressure vessel engineering to Fertilizer Control Order (FCO) certified fermented organic manure (FOM) extraction and rigorous EHS workplace protocols, our installations adhere strictly to national statutory standards.',
      metric: 'ASME, IS 16087 & FCO Compliance'
    }
  ];

  return (
    <section
      id="why-choose-us"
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
            <ShieldCheck size={14} color="#497D57" />
            Verifiable Engineering Strengths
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
            WHY INDUSTRY LEADERS <br />
            <span style={{ color: '#497D57' }}>PARTNER WITH OUR ALLIANCE</span>
          </h2>

          <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#BFC5C3' }}>
            We combine proven European-partnered anaerobic digestion with precision in-house gas separation manufacturing.
            Our strengths are anchored in verified installations, laboratory-proven parameters, and rigorous industrial quality.
          </p>
        </div>

        {/* 6-Pillar Editorial Grid */}
        <div
          className="why-choose-us-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '32px'
          }}
        >
          {pillars.map((p, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(21, 24, 23, 0.75)',
                border: '1px solid rgba(191, 197, 195, 0.16)',
                borderRadius: '18px',
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backdropFilter: 'blur(16px)',
                transition: 'all 0.3s ease',
                boxShadow: '0 12px 30px rgba(0,0,0,0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(73, 125, 87, 0.6)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.16)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)';
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'rgba(13, 15, 14, 0.9)',
                      border: '1px solid rgba(191, 197, 195, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {p.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: 'rgba(191, 197, 195, 0.5)',
                      fontWeight: 700
                    }}
                  >
                    0{i + 1}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: '#8be0a0',
                    letterSpacing: '0.08em',
                    marginBottom: '8px'
                  }}
                >
                  {p.subtitle}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    marginBottom: '16px',
                    lineHeight: 1.25
                  }}
                >
                  {p.title}
                </h3>

                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.7,
                    color: '#BFC5C3',
                    marginBottom: '24px'
                  }}
                >
                  {p.description}
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid rgba(191, 197, 195, 0.12)',
                  paddingTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                <CheckCircle2 size={15} color="#497D57" style={{ flexShrink: 0 }} />
                <span>{p.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
