import React from 'react';
import { Factory, Droplets, Wind } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '140px 48px 48px',
        pointerEvents: 'none'
      }}
    >
      {/* Top Banner Tag */}
      <div style={{ maxWidth: '1440px', width: '100%', margin: '0 auto', pointerEvents: 'auto' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 18px',
            borderRadius: '9999px',
            background: 'rgba(21, 24, 23, 0.75)',
            border: '1px solid rgba(191, 197, 195, 0.2)',
            backdropFilter: 'blur(12px)',
            marginBottom: '28px'
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#497D57',
              boxShadow: '0 0 10px #497D57'
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.12em',
              color: '#F5F5F0',
              textTransform: 'uppercase'
            }}
          >
            Turnkey Bio-CBG Plants • Anaerobic Digestion • Gas Purification Systems
          </span>
        </div>

        {/* Hero Title and Subtitle */}
        <div style={{ maxWidth: '980px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 6.2vw, 84px)',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              marginBottom: '28px'
            }}
          >
            ENGINEERING A <br />
            <span
              style={{
                background: 'linear-gradient(90deg, #FFFFFF 0%, #BFC5C3 50%, #497D57 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              CLEANER TOMORROW.
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(16px, 1.35vw, 21px)',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#BFC5C3',
              maxWidth: '680px',
              marginBottom: '36px'
            }}
          >
            Bringing together Uzzala's anaerobic digestion and Bio-CBG work with
            Airshuddhi's gas purification and industrial gas systems.
          </p>

          {/* Verified areas of work */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '16px',
              maxWidth: '780px',
              marginTop: '16px'
            }}
          >
            {[
              {
                icon: <Factory size={18} color="#497D57" />,
                title: 'Anaerobic digestion',
                desc: 'CSTR & Plug Flow · Uzzala'
              },
              {
                icon: <Droplets size={18} color="#497D57" />,
                title: 'Biogas purification',
                desc: 'PSA, membranes & scrubbing'
              },
              {
                icon: <Wind size={18} color="#497D57" />,
                title: 'Industrial gas systems',
                desc: 'Nitrogen, oxygen & air treatment'
              }
            ].map((badge, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(21, 24, 23, 0.65)',
                  border: '1px solid rgba(191, 197, 195, 0.14)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '10px',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <div style={{ marginTop: '2px' }}>{badge.icon}</div>
                <div>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#F5F5F0',
                      letterSpacing: '0.02em'
                    }}
                  >
                    {badge.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: 'rgba(191, 197, 195, 0.75)',
                      marginTop: '3px'
                    }}
                  >
                    {badge.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        style={{
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          pointerEvents: 'auto',
          paddingTop: '40px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '2px',
              height: '42px',
              background: 'rgba(191, 197, 195, 0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '50%',
                background: '#497D57',
                animation: 'pulseIndicator 1.8s infinite ease-in-out'
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.14em',
                color: '#F5F5F0',
                textTransform: 'uppercase'
              }}
            >
              SCROLL TO EXPLORE INDUSTRIAL PLANT
            </div>
            <div
              style={{
                fontSize: '11px',
                color: 'rgba(191, 197, 195, 0.6)',
                marginTop: '3px'
              }}
            >
              Interactive 3D Journey: Organic Waste → Digester → Purification → Clean Energy
            </div>
          </div>
        </div>

        {/* Industrial Coordinates / Status */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'rgba(191, 197, 195, 0.55)',
            textAlign: 'right'
          }}
          className="hidden-mobile"
        >
          <div>CONCEPTUAL PLANT VISUALIZATION</div>
          <div style={{ color: '#497D57', marginTop: '2px' }}>CAMERA MOVEMENT FOLLOWS YOUR SCROLL</div>
        </div>
      </div>

      <style>{`
        @keyframes pulseIndicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </section>
  );
}
