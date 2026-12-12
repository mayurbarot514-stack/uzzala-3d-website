import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ ready, onLoaded }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!ready) return undefined;

    const fadeTimeout = window.setTimeout(() => setFading(true), 300);
    const completeTimeout = window.setTimeout(onLoaded, 850);

    return () => {
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(completeTimeout);
    };
  }, [onLoaded, ready]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: '#0D0F0E',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div style={{ maxWidth: '440px', width: '100%', textAlign: 'center' }}>
        {/* Engineering badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '9999px',
            background: 'rgba(73, 125, 87, 0.12)',
            border: '1px solid rgba(73, 125, 87, 0.3)',
            marginBottom: '24px'
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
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
              color: '#BFC5C3'
            }}
          >
            UZZALA × AIRSHUDDHI · COMPANY OVERVIEW
          </span>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            marginBottom: '12px'
          }}
        >
          ENGINEERING A CLEANER TOMORROW
        </h1>

        <p
          style={{
            fontSize: '13px',
            color: 'rgba(191, 197, 195, 0.7)',
            marginBottom: '36px',
            lineHeight: 1.6
          }}
        >
          A conceptual 3D introduction to bioenergy and process engineering
        </p>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: '3px',
            backgroundColor: 'rgba(191, 197, 195, 0.15)',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '18px',
            position: 'relative'
          }}
          role="progressbar"
          aria-label="Preparing the 3D plant visualization"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={ready ? 100 : undefined}
        >
          <div
            className={`loading-progress${ready ? ' is-complete' : ''}`}
            style={{
              height: '100%',
              width: ready ? '100%' : '34%',
              backgroundColor: '#497D57',
              boxShadow: '0 0 12px #5ea170',
              transition: 'width 0.35s ease-out'
            }}
          />
        </div>

        {/* Telemetry info */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#BFC5C3'
          }}
          aria-live="polite"
        >
          <span>{ready ? 'VISUALIZATION READY' : 'INITIALIZING 3D SCENE...'}</span>
          <span style={{ color: '#497D57', fontWeight: 700 }}>
            {ready ? 'READY' : 'WAIT'}
          </span>
        </div>
      </div>
    </div>
  );
}
