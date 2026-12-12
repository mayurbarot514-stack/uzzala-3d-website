import React, { useState } from 'react';
import { Building2, Award, Globe2, ShieldCheck, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import SourcedImage from './SourcedImage.jsx';

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('both'); // 'both' | 'uzzala' | 'airshuddhi'

  return (
    <section
      id="about"
      style={{
        position: 'relative',
        backgroundColor: '#151817',
        color: '#F5F5F0',
        padding: '120px 48px',
        zIndex: 10,
        borderTop: '1px solid rgba(191, 197, 195, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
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
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#497D57' }} />
            TWO COMPANY PROFILES
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '24px'
            }}
          >
            <div style={{ maxWidth: '820px' }}>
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
                RENEWABLE ENERGY & <br />
                <span style={{ color: '#BFC5C3' }}>INDUSTRIAL GAS TECHNOLOGIES</span>
              </h2>
            </div>

            {/* Filter Toggle */}
            <div
              className="about-filter-tabs"
              style={{
                display: 'inline-flex',
                background: 'rgba(13, 15, 14, 0.8)',
                padding: '4px',
                borderRadius: '10px',
                border: '1px solid rgba(191, 197, 195, 0.18)'
              }}
            >
              {[
                { id: 'both', label: 'Both Companies' },
                { id: 'uzzala', label: 'Uzzala Bio Energy' },
                { id: 'airshuddhi', label: 'Airshuddhi Engineers' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: activeTab === tab.id ? '#497D57' : 'transparent',
                    color: activeTab === tab.id ? '#FFFFFF' : '#BFC5C3',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Company Detailed Profiles (Editorial Split-Screen) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {/* 1. UZZALA BIO ENERGY SOLUTIONS PROFILE */}
          {(activeTab === 'both' || activeTab === 'uzzala') && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
                gap: '56px',
                alignItems: 'center',
                padding: '48px',
                borderRadius: '20px',
                background: 'rgba(21, 24, 23, 0.7)',
                border: '1px solid rgba(73, 125, 87, 0.35)',
                backdropFilter: 'blur(16px)'
              }}
              className="company-profile-card"
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '16px'
                  }}
                >
                  <img
                    src="/images/uzzala/uzzala-logo.png"
                    alt="Uzzala Bio Energy Solutions Logo"
                    style={{ height: '34px', objectFit: 'contain' }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: '#497D57',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase'
                    }}
                  >
                    EPC Renewable Turnkey Contractor
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '32px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    marginBottom: '20px',
                    lineHeight: 1.2
                  }}
                >
                  Uzzala Bio Energy Solutions
                </h3>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: '#BFC5C3',
                    marginBottom: '20px'
                  }}
                >
                  Uzzala Bio Energy Solutions develops bioenergy projects that convert organic feedstocks into
                  biogas and Bio-CBG. Its published portfolio includes anaerobic digestion systems and organic
                  fertilizer products.
                </p>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: '#BFC5C3',
                    marginBottom: '24px'
                  }}
                >
                  Uzzala describes turnkey project execution and offers CSTR and PLUG FLOW Multi Feed Digesters.
                  Its PLUG FLOW offering is presented in association with Arciplug, Finland.
                </p>

                {/* Verified Core Pillars */}
                <div
                  className="company-profile__pillars"
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '28px' }}
                >
                  {[
                    'Turnkey EPC Execution',
                    'CSTR & Plug-Flow Digesters',
                    'Arciplug® Technology Partner',
                    'Biogas and Bio-CBG projects',
                    'H₂S removal and gas purification',
                    'Organic fertilizer products'
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#F5F5F0' }}>
                      <CheckCircle2 size={16} color="#497D57" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Locations */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    borderRadius: '10px',
                    background: 'rgba(13, 15, 14, 0.7)',
                    border: '1px solid rgba(191, 197, 195, 0.14)',
                    fontSize: '12px',
                    color: '#BFC5C3'
                  }}
                >
                  <MapPin size={18} color="#497D57" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Corporate:</strong> 402, Smart Walls, Nr Science City Circle, SP Ring Road, Ahmedabad, Gujarat.<br />
                    <strong>Regional Office:</strong> Paras Enclave Market Complex, Muzaffarnagar, Uttar Pradesh.
                  </div>
                </div>
              </div>

              {/* Authentic Facility Image */}
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(191, 197, 195, 0.2)',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
                    position: 'relative'
                  }}
                >
                  <SourcedImage
                    src="/images/uzzala/uzzala-cbg-plant-installation-1.jpg"
                    alt="Photograph of a Bio-CBG plant featured on Uzzala Bio Energy’s official website"
                    company="Uzzala Bio Energy"
                    sourceUrl="https://www.uzzalabioenergy.com/"
                    style={{ height: '420px' }}
                    sizes="(max-width: 760px) 100vw, 48vw"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '20px 24px',
                      background: 'linear-gradient(to top, rgba(13, 15, 14, 0.95) 0%, rgba(13, 15, 14, 0) 100%)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
                        Uzzala Bio-CBG plant
                      </div>
                      <div style={{ fontSize: '11px', color: '#8be0a0', fontFamily: 'var(--font-mono)' }}>
                        Official Uzzala Bio Energy photograph
                      </div>
                    </div>
                    <span className="glass-pill" style={{ padding: '4px 10px', fontSize: '11px', color: '#FFFFFF' }}>
                      Official image
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. AIRSHUDDHI ENGINEERS PROFILE */}
          {(activeTab === 'both' || activeTab === 'airshuddhi') && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
                gap: '56px',
                alignItems: 'center',
                padding: '48px',
                borderRadius: '20px',
                background: 'rgba(21, 24, 23, 0.7)',
                border: '1px solid rgba(96, 165, 250, 0.35)',
                backdropFilter: 'blur(16px)'
              }}
              className="company-profile-card"
            >
              {/* Authentic Facility Image */}
              <div style={{ position: 'relative', order: 2 }}>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(191, 197, 195, 0.2)',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
                    position: 'relative'
                  }}
                >
                  <SourcedImage
                    src="/images/airshuddhi/biogas-purification-system-photo.jpg"
                    alt="Photograph of Airshuddhi biogas purification vessels and process pipework from its official product page"
                    company="Airshuddhi Engineers"
                    sourceUrl="https://www.airshuddhi.com/bio-gas-purification-plant.php"
                    style={{ height: '420px' }}
                    sizes="(max-width: 760px) 100vw, 48vw"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '20px 24px',
                      background: 'linear-gradient(to top, rgba(13, 15, 14, 0.95) 0%, rgba(13, 15, 14, 0) 100%)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
                        Biogas purification equipment
                      </div>
                      <div style={{ fontSize: '11px', color: '#93c5fd', fontFamily: 'var(--font-mono)' }}>
                        Official Airshuddhi Engineers product photograph
                      </div>
                    </div>
                    <span className="glass-pill" style={{ padding: '4px 10px', fontSize: '11px', color: '#FFFFFF' }}>
                      Biogas purification
                    </span>
                  </div>
                </div>
              </div>

              {/* Text Information */}
              <div style={{ order: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '16px'
                  }}
                >
                  <img
                    src="/images/airshuddhi/airshuddhi-logo.png"
                    alt="Airshuddhi Engineers Logo"
                    style={{ height: '34px', objectFit: 'contain' }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: '#60a5fa',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Gas Separation & Purification Manufacturer
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '32px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    marginBottom: '20px',
                    lineHeight: 1.2
                  }}
                >
                  Airshuddhi Engineers
                </h3>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: '#BFC5C3',
                    marginBottom: '20px'
                  }}
                >
                  Airshuddhi Engineers lists biogas generation and purification systems alongside on-site PSA
                  nitrogen and PSA/VPSA oxygen plants.
                </p>

                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.75,
                    color: '#BFC5C3',
                    marginBottom: '24px'
                  }}
                >
                  Its published product range also includes H₂S scrubbers, air dryers, pressure vessels and gas
                  equipment. The company’s products are presented separately from Uzzala Bio Energy’s portfolio.
                </p>

                {/* Verified Core Capabilities */}
                <div
                  className="company-profile__pillars"
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '28px' }}
                >
                  {[
                    'Biogas generation and purification',
                    'PSA nitrogen plants',
                    'PSA and VPSA oxygen plants',
                    'H₂S scrubbers',
                    'Air dryers',
                    'Pressure vessels'
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#F5F5F0' }}>
                      <CheckCircle2 size={16} color="#60a5fa" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Location */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    borderRadius: '10px',
                    background: 'rgba(13, 15, 14, 0.7)',
                    border: '1px solid rgba(191, 197, 195, 0.14)',
                    fontSize: '12px',
                    color: '#BFC5C3'
                  }}
                >
                  <MapPin size={18} color="#60a5fa" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Corporate Headquarters:</strong> 401 & 402, Smart Walls, Nr Science City Circle, SP Ring Road, Ahmedabad - 380060, Gujarat, India.<br />
                    <strong>Telephones:</strong> +91 97242 41062 / +91 80000 13545 | <strong>Email:</strong> info@airshuddhi.com
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
