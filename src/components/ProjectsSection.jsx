import React, { useState } from 'react';
import { MapPin, ArrowUpRight, CheckCircle2, ShieldCheck, Factory, Gauge } from 'lucide-react';

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all'); // 'all' | 'uzzala' | 'airshuddhi'

  const projects = [
    {
      id: 'jansath-muzaffarnagar',
      name: '6 TPD Multifeed Dry Digestion Bio-CBG Plant',
      client: 'Radha Raman Green Energy (Inaugurated with IGL)',
      location: 'Jansath, Muzaffarnagar, Uttar Pradesh',
      state: 'Uttar Pradesh',
      capacity: '6 TPD (Tons Per Day) Bio-CBG',
      feedstock: 'Paddy Straw, Pressmud & Agricultural Residue',
      technology: 'Multifeed Dry Anaerobic Digestion / Arciplug® Plug Flow',
      company: 'Uzzala Bio Energy Solutions',
      companyColor: '#497D57',
      image: '/images/projects/uzzala-project-jansath-muzaffarnagar.jpg',
      alt: '6 TPD Bio-CBG Plant in Jansath Muzaffarnagar Uttar Pradesh by Uzzala Bio Energy',
      description:
        'A landmark commercial bio-refinery in Western Uttar Pradesh engineered by Uzzala Bio Energy. Built with high-solids dry anaerobic digestion technology processing agricultural residues, eliminating stubble burning, and delivering commercial-grade CBG connected to the regional gas network.',
      status: 'Commissioned & Operational'
    },
    {
      id: 'gulbarga-karnataka',
      name: '6 TPD Pressmud CSTR Bio-CBG Refinery',
      client: 'Commercial Agro-Energy Enterprise',
      location: 'Gulbarga, Karnataka',
      state: 'Karnataka',
      capacity: '6 TPD Purified Bio-CNG',
      feedstock: 'Sugarcane Pressmud & Organic Slurry',
      technology: 'CSTR Continuous Stirred Reactor with Draft Agitation',
      company: 'Uzzala Bio Energy Solutions',
      companyColor: '#497D57',
      image: '/images/projects/uzzala-project-gulbarga-pressmud.jpg',
      alt: '6 TPD Pressmud Bio-CBG Refinery in Gulbarga Karnataka by Uzzala Bio Energy',
      description:
        'Large-scale industrial Bio-CBG facility in Gulbarga converting sugarcane pressmud into clean fuel. Features high-capacity CSTR digestion tanks with draft-tube agitation, internal heating coils, and automated organic bio-fertilizer extraction.',
      status: 'Commissioned & Operational'
    },
    {
      id: 'maharashtra-cbg',
      name: 'Sugar Mill Agro-Residue Bio-CBG Facility',
      client: 'Integrated Sugar & Distillery Complex',
      location: 'Maharashtra Industrial Belt',
      state: 'Maharashtra',
      capacity: 'Commercial Multi-Ton CBG Output',
      feedstock: 'Pressmud, Bagasse & Spent Wash',
      technology: 'Integrated Anaerobic Digester & Gas Upgrading Skid',
      company: 'Uzzala Bio Energy Solutions',
      companyColor: '#497D57',
      image: '/images/projects/uzzala-project-maharashtra-cbg.jpg',
      alt: 'Sugar Mill Agro-Residue CBG Installation in Maharashtra by Uzzala Bio Energy',
      description:
        'Turnkey biomass valorization installation engineered for captive sugar mill operations in Maharashtra. Directly addresses agro-waste disposal challenges by transforming pressmud into high-methane vehicular fuel.',
      status: 'Commercial Operation'
    },
    {
      id: 'gujarat-psa-skids',
      name: 'Commercial PSA Biogas Purification Skids',
      client: 'Industrial Bio-Refineries & City Gas Networks',
      location: 'Ahmedabad & Gujarat Industrial Corridors',
      state: 'Gujarat',
      capacity: '50 Nm³/h to 5,000 Nm³/h Modular Upgrading',
      feedstock: 'Raw Biogas (55% – 60% CH4)',
      technology: 'Twin-Tower PSA with Carbon Molecular Sieves (CMS 3K)',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      image: '/images/projects/airshuddhi-psa-purification-gujarat.jpg',
      alt: 'PSA Biogas Purification Skid Installation in Gujarat by Airshuddhi Engineers',
      description:
        'Airshuddhi manufactured and commissioned multiple high-efficiency twin-tower PSA purification systems in Gujarat. Automatically purifies raw biogas to >98.8% CH4, meeting IS 16087 automotive norms for cascade bottling and direct grid injection.',
      status: 'Multiple Active Sites'
    },
    {
      id: 'psa-nitrogen-industrial',
      name: 'On-Site High-Purity PSA Nitrogen Plants',
      client: 'Metallurgical, Chemical & Packaging Enterprises',
      location: 'Gujarat, Maharashtra & North India',
      state: 'Pan-India',
      capacity: '1 to 1,000 Nm³/h (Up to 99.999% N2)',
      feedstock: 'Compressed Atmospheric Air',
      technology: 'PSA Twin Adsorption with Deoxo Catalytic Purifier',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      image: '/images/projects/airshuddhi-psa-nitrogen-industrial.jpg',
      alt: 'Industrial PSA Nitrogen Generator Plant by Airshuddhi Engineers',
      description:
        'High-spec on-site nitrogen generation plants installed for heat treatment furnaces, chemical blanketing, and food packaging. Integrated with Deoxo catalytic polishing units to suppress residual oxygen down to an ultra-low 3 PPM.',
      status: 'Operational 24/7'
    },
    {
      id: 'h2s-scrubber-installation',
      name: 'Biological H2S Desulfurization Columns',
      client: 'Commercial Bio-CBG Facilities',
      location: 'Pan-India Commercial Sites',
      state: 'Pan-India',
      capacity: 'Inlet H2S up to 10,000 PPM → Outlet < 5 PPM',
      feedstock: 'Sour Biogas Stream',
      technology: 'Biological Packed Trickling Columns & Chemical Beds',
      company: 'Airshuddhi Engineers',
      companyColor: '#60a5fa',
      image: '/images/projects/airshuddhi-h2s-scrubber-installation.jpg',
      alt: 'Biological H2S Scrubber Installation by Airshuddhi Engineers',
      description:
        'Specialized desulfurization columns engineered and manufactured by Airshuddhi to strip toxic and corrosive H2S before the gas enters compressors or upgrading membranes. Achieves >99% desulfurization with low operational overhead.',
      status: 'Active Field Performance'
    }
  ];

  const filtered =
    filter === 'all'
      ? projects
      : filter === 'uzzala'
      ? projects.filter((p) => p.company.includes('Uzzala'))
      : projects.filter((p) => p.company.includes('Airshuddhi'));

  return (
    <section
      id="projects"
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
          <div style={{ maxWidth: '840px' }}>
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
              Verified Projects & Installations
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
              PROVEN TRACK RECORD: <br />
              <span style={{ color: '#BFC5C3' }}>GROUNDED IN ACTUAL INDUSTRIAL RESULTS</span>
            </h2>
          </div>

          {/* Filter Tabs */}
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
              { id: 'all', label: 'All Projects (6)' },
              { id: 'uzzala', label: 'Uzzala Bio-CBG (3)' },
              { id: 'airshuddhi', label: 'Airshuddhi Gas Skids (3)' }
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

        {/* Projects Editorial Showcase */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {filtered.map((proj, idx) => (
            <div
              key={proj.id}
              style={{
                display: 'grid',
                gridTemplateColumns: idx % 2 === 0 ? 'minmax(420px, 1.15fr) 1fr' : '1fr minmax(420px, 1.15fr)',
                gap: '48px',
                alignItems: 'center',
                background: 'rgba(21, 24, 23, 0.85)',
                border: '1px solid rgba(191, 197, 195, 0.18)',
                borderRadius: '24px',
                padding: '44px',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}
              className="project-row"
            >
              {/* Project Image */}
              <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(191, 197, 195, 0.2)',
                    position: 'relative'
                  }}
                >
                  <img
                    src={proj.image}
                    alt={proj.alt}
                    style={{
                      width: '100%',
                      height: '380px',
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
                      background: 'rgba(13, 15, 14, 0.88)',
                      border: `1px solid ${proj.companyColor}`,
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    {proj.company}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      right: '16px',
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      background: 'rgba(13, 15, 14, 0.88)',
                      border: '1px solid rgba(73, 125, 87, 0.4)',
                      color: '#8be0a0',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      backdropFilter: 'blur(8px)'
                    }}
                  >
                    {proj.status}
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div style={{ order: idx % 2 === 0 ? 2 : 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: proj.companyColor,
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '8px'
                  }}
                >
                  <MapPin size={15} />
                  <span>{proj.location}</span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '28px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                    marginBottom: '10px'
                  }}
                >
                  {proj.name}
                </h3>

                <div
                  style={{
                    fontSize: '13px',
                    color: 'rgba(191, 197, 195, 0.8)',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '18px'
                  }}
                >
                  STAKEHOLDER: {proj.client}
                </div>

                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.75,
                    color: '#BFC5C3',
                    marginBottom: '28px'
                  }}
                >
                  {proj.description}
                </p>

                {/* Key Project Specs */}
                <div
                  style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid rgba(191, 197, 195, 0.12)',
                    marginBottom: '28px'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      background: 'rgba(13, 15, 14, 0.8)',
                      fontSize: '12px',
                      borderBottom: '1px solid rgba(191, 197, 195, 0.08)'
                    }}
                  >
                    <span style={{ color: 'rgba(191, 197, 195, 0.7)' }}>Capacity:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      {proj.capacity}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      background: 'rgba(13, 15, 14, 0.6)',
                      fontSize: '12px',
                      borderBottom: '1px solid rgba(191, 197, 195, 0.08)'
                    }}
                  >
                    <span style={{ color: 'rgba(191, 197, 195, 0.7)' }}>Feedstock:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{proj.feedstock}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      background: 'rgba(13, 15, 14, 0.8)',
                      fontSize: '12px'
                    }}
                  >
                    <span style={{ color: 'rgba(191, 197, 195, 0.7)' }}>Technology:</span>
                    <span style={{ color: proj.companyColor, fontWeight: 700 }}>{proj.technology}</span>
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
                    padding: '10px 20px',
                    borderRadius: '8px',
                    background: 'rgba(13, 15, 14, 0.8)',
                    border: '1px solid rgba(191, 197, 195, 0.25)',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = proj.companyColor;
                    e.currentTarget.style.background = proj.companyColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(191, 197, 195, 0.25)';
                    e.currentTarget.style.background = 'rgba(13, 15, 14, 0.8)';
                  }}
                >
                  <span>Request Installation Blueprint</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .project-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
