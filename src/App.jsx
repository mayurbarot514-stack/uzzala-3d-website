import React, {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
  useRef,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductionHUD from './components/three/ProductionHUD';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import TechnologyJourneySection from './components/TechnologyJourneySection';
import TechnologiesSection from './components/TechnologiesSection';
import ProductsSection from './components/ProductsSection';
import ProjectsSection from './components/ProjectsSection';
import IndustriesSection from './components/IndustriesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';

import { Activity, MapPin, Phone, Mail, ArrowUpRight, ChevronDown, Check, Zap, Flame, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PlantCanvas = lazy(() => import('./components/three/PlantCanvas'));

class PlantSceneErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('The 3D plant visualization failed to load.', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="scene-fallback" role="status">
          <span>3D VISUALIZATION UNAVAILABLE</span>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const scrollProgressRef = useRef(0);
  const progressListenersRef = useRef([]);
  const lenisInstanceRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const prefersReducedMotionRef = useRef(false);

  const publishProgress = useCallback((progress) => {
    scrollProgressRef.current = progress;
    progressListenersRef.current.forEach((listener) => listener(progress));
  }, []);

  const subscribeToProgress = useCallback((listener) => {
    progressListenersRef.current = [...progressListenersRef.current, listener];
    listener(scrollProgressRef.current);

    return () => {
      progressListenersRef.current = progressListenersRef.current.filter(
        (subscriber) => subscriber !== listener,
      );
    };
  }, []);

  const handleCanvasReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    prefersReducedMotionRef.current = prefersReducedMotion;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95
    });

    lenisInstanceRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onRaf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    const journey = document.getElementById('hero-journey-container');
    const canvas = document.getElementById('journey-canvas');
    if (!journey || !canvas) {
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      throw new Error('The production journey or its pinned canvas is missing.');
    }

    const trigger = ScrollTrigger.create({
      trigger: journey,
      pin: canvas,
      pinSpacing: false,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: (self) => {
        publishProgress(self.progress);
      },
    });
    scrollTriggerRef.current = trigger;
    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
      scrollTriggerRef.current = null;
      gsap.ticker.remove(onRaf);
      lenis.destroy();
    };
  }, [publishProgress]);

  const handleStageJump = useCallback((targetProgress) => {
    const trigger = scrollTriggerRef.current;
    const lenis = lenisInstanceRef.current;
    if (trigger && lenis) {
      const targetY = trigger.start + targetProgress * (trigger.end - trigger.start);
      lenis.scrollTo(targetY, {
        duration: prefersReducedMotionRef.current ? 0 : 1.5,
      });
    }
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) {
      console.error(`Navigation target "${sectionId}" was not found.`);
      return;
    }

    const lenis = lenisInstanceRef.current;
    if (lenis) {
      lenis.scrollTo(section, {
        duration: prefersReducedMotionRef.current ? 0 : 1.2,
      });
    } else {
      section.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  const handleContactSubmit = useCallback((event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const inquiry = [
      `Name: ${formData.get('name')}`,
      `Organization: ${formData.get('organization') || 'Not provided'}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone')}`,
      `Technology: ${formData.get('technology')}`,
      `Feedstock and capacity: ${formData.get('details') || 'Not provided'}`,
    ].join('\n');
    const subject = encodeURIComponent('Bio-CBG / Engineering Project Inquiry');
    const body = encodeURIComponent(inquiry);

    window.location.href = `mailto:info@airshuddhi.com?subject=${subject}&body=${body}`;
  }, []);

  return (
    <div className="app-container">
      {/* Visual grain overlay */}
      <div className="noise-overlay" />

      {/* Live Production Journey Telemetry HUD */}
      {sceneReady && (
        <ProductionHUD
          subscribeToProgress={subscribeToProgress}
          onStageJump={handleStageJump}
        />
      )}

      {/* Minimal Sticky Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Scrollable Content Layer */}
      <div className="content-layer">
        {/* =========================================================================
            --- COMPLETE 9-STAGE 3D INDUSTRIAL PRODUCTION JOURNEY SCROLL TRACK ---
            ========================================================================= */}
        <div id="hero-journey-container" style={{ position: 'relative' }}>
          <div
            id="journey-canvas"
            className={`canvas-container${sceneReady ? ' is-3d-ready' : ''}`}
          >
            <PlantSceneErrorBoundary>
              <Suspense fallback={null}>
                <PlantCanvas
                  journeyProgressRef={scrollProgressRef}
                  onCreated={handleCanvasReady}
                />
              </Suspense>
            </PlantSceneErrorBoundary>
          </div>

          {/* Section 01: Hero Opening View */}
          <HeroSection />

          {/* SCENE 1: RAW MATERIAL ARRIVAL */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginLeft: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(73, 125, 87, 0.4)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#497D57',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 01 // RAW MATERIAL ARRIVAL
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                EVERY RESOURCE HAS A SECOND LIFE.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Multi-axle transport trucks arrive from regional agricultural belts, delivering crop residue,
                sugarcane pressmud, paddy straw, and livestock slurry. Unloaded onto reinforced weighbridges and
                reception bunkers, raw biomass is inspected before continuous conveyor feeding.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🌾 Paddy Straw & Crop Residue
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🌱 Sugar Mill Pressmud
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🚛 Automated Unloading Ramp
                </span>
              </div>
            </div>
          </section>

          {/* SCENE 2: PRE-PROCESSING MACHINERY */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginRight: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(191, 197, 195, 0.25)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#497D57',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 02 // FEEDSTOCK PREPARATION & SHREDDING
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                MECHANICAL SIZING & SLURRY CONDITIONING.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Biomass moves up heavy-duty inclined rubber conveyors into dual-shaft industrial shredders.
                Particles are reduced to uniform fractions, blended in hydro-cyclonic mixing vats with recirculated
                effluent, and propelled via progressive cavity feed pumps directly into the digester.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  ⚙️ Dual-Shaft Industrial Shredder
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🥣 Slurry Blending Vat
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🔄 15% – 25% Solids Calibration
                </span>
              </div>
            </div>
          </section>

          {/* SCENE 3: ANAEROBIC DIGESTER WITH CUTAWAY */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginLeft: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(73, 125, 87, 0.45)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#497D57',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 03 // ANAEROBIC DIGESTION (CUTAWAY VIEW)
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                MICROBIAL CONVERSION IN THE ABSENCE OF OXYGEN.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Inside the 16-meter insulated stainless steel CSTR digestion tank, consortia of anaerobic
                methanogenic microbes break down volatile solids. Internal heating coils sustain optimal mesophilic
                temperatures (37°C) while central impellers prevent crusting. Methane gas bubbles nucleate and rise
                into the flexible collector dome.
              </p>
              <div
                style={{
                  padding: '14px',
                  background: 'rgba(73, 125, 87, 0.15)',
                  borderRadius: '8px',
                  border: '1px solid rgba(73, 125, 87, 0.3)',
                  fontSize: '12px',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <Activity size={20} color="#5ea170" />
                <span>
                  <strong>Biological Yield:</strong> ~60% CH4, 38% CO2, raw biogas collecting continuously under the double-membrane hood.
                </span>
              </div>
            </div>
          </section>

          {/* SCENE 4: RAW BIOGAS OVERHEAD PIPELINE */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginRight: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(191, 197, 195, 0.25)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#60a5fa',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 04 // OVERHEAD GAS TRANSPORT PIPELINE
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                FOLLOWING THE CONTINUOUS GAS PATHWAY.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Raw biogas is drawn from the digester crown through elevated stainless steel gallows pipe racks.
                Equipped with automatic condensate drip traps, inline pressure gauges, and isolation valves, the
                piping routes the pressurized raw gas stream toward the conditioning area.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>MATERIAL</div>
                  <div style={{ color: '#FFFFFF', fontWeight: 700 }}>SS 304 / 316 Chrome Piping</div>
                </div>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>SAFETY</div>
                  <div style={{ color: '#60a5fa', fontWeight: 700 }}>Inline Condensate Drips</div>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 5: GAS CLEANING & H2S SCRUBBING */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginLeft: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(96, 165, 250, 0.4)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#60a5fa',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 05 // GAS CLEANING & H2S SCRUBBING
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                STRIPPING CORROSIVE IMPURITIES TO &lt; 5 PPM.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Raw biogas enters a chilled moisture knockout drum before ascending Airshuddhi’s biological trickling
                scrubber column. Specialized sulfur-oxidizing bacteria and chemical iron-sponge beds strip toxic,
                corrosive hydrogen sulfide (H2S) from 10,000 PPM down to &lt; 5 PPM, shielding downstream equipment.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>H2S REDUCTION</div>
                  <div style={{ color: '#FFFFFF', fontWeight: 700 }}>&gt; 99.0% Efficiency</div>
                </div>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>OUTLET LEVEL</div>
                  <div style={{ color: '#60a5fa', fontWeight: 700 }}>&lt; 5 PPM (&lt; 20 mg/m³)</div>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 6: BIOGAS UPGRADING (PSA / MEMBRANE) */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginRight: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(191, 197, 195, 0.25)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#60a5fa',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 06 // BIOGAS UPGRADING (PSA MOLECULAR SEPARATION)
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                CO2 SEPARATION TO REACH &gt; 98.8% CH4 PURITY.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Sweetened gas passes into Airshuddhi’s twin-tower Pressure Swing Adsorption (PSA) module filled with
                Carbon Molecular Sieves (CMS 3K). In a rapid 5-step cycle, CO2 is selectively trapped while pure
                methane passes through, meeting stringent IS 16087:2016 vehicular fuel standards.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>CH4 PURITY</div>
                  <div style={{ color: '#60a5fa', fontWeight: 700 }}>98.5% – 99.2%</div>
                </div>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>METHANE SLIP</div>
                  <div style={{ color: '#8be0a0', fontWeight: 700 }}>&lt; 1.5% Ultra-Low Loss</div>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 7: 250 BAR COMPRESSION & HORTONSPHERE STORAGE */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '620px',
                marginLeft: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.88)',
                border: '1px solid rgba(73, 125, 87, 0.4)',
                borderRadius: '16px',
                padding: '36px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#497D57',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 07 // HIGH-PRESSURE 250 BAR COMPRESSION
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                GAS DENSIFICATION & BUFFER STORAGE.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                Purified biomethane is elevated through multi-stage reciprocating gas compressors up to 250 BAR
                working pressure. It is safely buffered within spherical high-pressure Hortonspheres engineered with
                ASME Section VIII safety relief valves and intercoolers.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>WORKING PRESSURE</div>
                  <div style={{ color: '#FFFFFF', fontWeight: 700 }}>200 to 250 BAR</div>
                </div>
                <div style={{ padding: '10px', background: 'rgba(28, 33, 31, 0.6)', borderRadius: '8px', fontSize: '12px' }}>
                  <div style={{ color: '#859990', fontSize: '10px' }}>STORAGE TYPE</div>
                  <div style={{ color: '#497D57', fontWeight: 700 }}>Spherical Hortonsphere</div>
                </div>
              </div>
            </div>
          </section>

          {/* SCENE 8: FINAL BIO-CBG PRODUCT & DISPATCH */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '680px',
                marginRight: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.92)',
                border: '1px solid rgba(73, 125, 87, 0.5)',
                borderRadius: '16px',
                padding: '40px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.65)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#8be0a0',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 08 // FINAL PRODUCT: COMPRESSED BIO-GAS
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 3.5vw, 44px)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                  marginBottom: '14px'
                }}
              >
                FROM ORGANIC WASTE <br />
                <span style={{ color: '#497D57' }}>TO CLEAN ENERGY.</span>
              </h2>
              <div
                style={{
                  fontSize: '14px',
                  color: 'rgba(191, 197, 195, 0.85)',
                  marginBottom: '20px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                Engineering the complete journey towards a sustainable energy future.
              </div>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
                High-pressure cascade tube trailers connect to the automated filling manifold, loading 250 BAR
                Bio-CNG for distribution to city gas networks and automotive retail dispensing stations, completely
                replacing imported fossil fuels.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  ⛽ 250 BAR Cascade Trailers
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🚌 City Bus & Fleet Fuel
                </span>
                <span className="glass-pill" style={{ padding: '6px 14px', fontSize: '11px', color: '#F5F5F0' }}>
                  🌱 100% Fossil-Free
                </span>
              </div>
            </div>
          </section>

          {/* SCENE 9: DIGESTATE SEPARATION & BIO-FERTILIZER (FINAL DRAMATIC PULLBACK) */}
          <section
            style={{
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              padding: '120px 48px',
              pointerEvents: 'none'
            }}
          >
            <div
              style={{
                maxWidth: '640px',
                marginLeft: 'auto',
                pointerEvents: 'auto',
                background: 'rgba(21, 24, 23, 0.9)',
                border: '1px solid rgba(191, 197, 195, 0.3)',
                borderRadius: '16px',
                padding: '40px',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.65)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: '#497D57',
                  letterSpacing: '0.14em',
                  marginBottom: '10px'
                }}
              >
                SCENE 09 // CIRCULAR BY-PRODUCT STREAM
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginBottom: '16px'
                }}
              >
                VALUABLE FERMENTED ORGANIC BIO-FERTILIZER.
              </h2>
              <p style={{ color: '#BFC5C3', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
                Remaining digestate discharges from the digester base into industrial screw-press decanters.
                It is separated into solid Fermented Organic Manure (FOM) and liquid fertilizer (LFOM)—rich in organic
                carbon, NPK, and micronutrients—closing the complete circular loop and returning fertility to farmland.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ padding: '12px', background: 'rgba(28, 33, 31, 0.65)', borderRadius: '8px' }}>
                  <div style={{ color: '#859990', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>SOLID STREAM</div>
                  <div style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '13px' }}>Fermented Organic Manure (FOM)</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(28, 33, 31, 0.65)', borderRadius: '8px' }}>
                  <div style={{ color: '#859990', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>LIQUID STREAM</div>
                  <div style={{ color: '#8be0a0', fontWeight: 700, fontSize: '13px' }}>Liquid Bio-Fertilizer (LFOM)</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* =========================================================================
            --- IN-DEPTH CORPORATE SECTIONS WITH REAL AUTHENTIC PHOTOGRAPHY ---
            ========================================================================= */}

        {/* Section A: About the Companies */}
        <AboutSection />

        {/* Section D: Our Services (Verified EPC & Engineering Delivery) */}
        <ServicesSection onNavigate={handleNavigate} />

        {/* Section E: How The Technology Works (5-Step Renewable Gas Flow) */}
        <TechnologyJourneySection />

        {/* Section B: Verified Industrial Technologies */}
        <TechnologiesSection onNavigate={handleNavigate} />

        {/* Section C: Verified Products & Machinery */}
        <ProductsSection onNavigate={handleNavigate} />

        {/* Section F: Projects & Installations */}
        <ProjectsSection onNavigate={handleNavigate} />

        {/* Section G: Industries We Serve */}
        <IndustriesSection onNavigate={handleNavigate} />

        {/* Section H: Why Choose Us (Verifiable Strengths) */}
        <WhyChooseUsSection />

        {/* Section I: Contact & Consultation */}
        <section
          id="contact"
          style={{
            position: 'relative',
            backgroundColor: '#0D0F0E',
            padding: '120px 48px',
            borderTop: '1px solid rgba(191, 197, 195, 0.15)',
            zIndex: 10
          }}
        >
          <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
            <div
              className="contact-layout"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
                gap: '64px',
                alignItems: 'flex-start'
              }}
            >
              {/* Left Column: Direct Inquiries */}
              <div>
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
                  Engineering Consultation
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(36px, 4.5vw, 64px)',
                    fontWeight: 800,
                    lineHeight: 1.08,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                    marginBottom: '24px'
                  }}
                >
                  LET’S ENGINEER A <br />
                  <span style={{ color: '#497D57' }}>CLEANER TOMORROW.</span>
                </h2>

                <p style={{ color: '#BFC5C3', fontSize: '16px', lineHeight: 1.7, marginBottom: '36px' }}>
                  Whether you are planning a multi-feed Bio-CBG commercial plant, seeking to upgrade an existing
                  biogas digester with high-pressure PSA purification, or require high-purity on-site PSA Nitrogen
                  generators, our technical engineering teams are ready to support your project.
                </p>

                {/* Direct Office Contacts */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '36px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: 'rgba(21, 24, 23, 0.8)',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(191, 197, 195, 0.14)'
                    }}
                  >
                    <MapPin size={22} color="#497D57" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px' }}>
                        Corporate Headquarters (Ahmedabad)
                      </div>
                      <div style={{ fontSize: '13px', color: '#BFC5C3', lineHeight: 1.6 }}>
                        401 & 402, Smart Walls, Nr Science City Circle, SP Ring Road, Ahmedabad - 380060, Gujarat, India.
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: 'rgba(21, 24, 23, 0.8)',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(191, 197, 195, 0.14)'
                    }}
                  >
                    <Phone size={22} color="#60a5fa" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px' }}>
                        Direct Engineering Phone Lines
                      </div>
                      <div style={{ fontSize: '13px', color: '#BFC5C3', fontFamily: 'var(--font-mono)' }}>
                        <a href="tel:+919724241062" style={{ color: 'inherit' }}>+91 97242 41062</a>
                        {' • '}
                        <a href="tel:+918000013545" style={{ color: 'inherit' }}>+91 80000 13545</a>
                        {' • '}
                        <a href="tel:+919898232913" style={{ color: 'inherit' }}>+91 98982 32913</a>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      background: 'rgba(21, 24, 23, 0.8)',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '1px solid rgba(191, 197, 195, 0.14)'
                    }}
                  >
                    <Mail size={22} color="#8be0a0" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px' }}>
                        Email Enquiries
                      </div>
                      <div style={{ fontSize: '13px', color: '#BFC5C3', fontFamily: 'var(--font-mono)' }}>
                        <a href="mailto:info@airshuddhi.com" style={{ color: 'inherit' }}>info@airshuddhi.com</a>
                        {' • '}
                        <a href="mailto:airshuddhi@gmail.com" style={{ color: 'inherit' }}>airshuddhi@gmail.com</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Industrial Enquiry Form */}
              <div
                style={{
                  background: 'rgba(21, 24, 23, 0.95)',
                  border: '1px solid rgba(191, 197, 195, 0.2)',
                  borderRadius: '24px',
                  padding: '44px',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.6)'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '24px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '10px'
                  }}
                >
                  Project Technical Inquiry
                </h3>
                <p style={{ fontSize: '13px', color: '#BFC5C3', marginBottom: '28px' }}>
                  Complete the details below to open a pre-filled inquiry in your email app. Review it there and send it to our engineering team.
                </p>

                <form
                  onSubmit={handleContactSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                >
                  <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label htmlFor="contact-name" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                        YOUR NAME *
                      </label>
                      <input
                        required
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="e.g. Rajesh Sharma"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(13, 15, 14, 0.8)',
                          border: '1px solid rgba(191, 197, 195, 0.2)',
                          color: '#FFFFFF',
                          fontSize: '13px',
                          outline: 'none'
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-organization" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                        ORGANIZATION / ENTERPRISE
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        name="organization"
                        autoComplete="organization"
                        placeholder="Company name"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(13, 15, 14, 0.8)',
                          border: '1px solid rgba(191, 197, 195, 0.2)',
                          color: '#FFFFFF',
                          fontSize: '13px',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>

                  <div className="contact-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label htmlFor="contact-email" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        required
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(13, 15, 14, 0.8)',
                          border: '1px solid rgba(191, 197, 195, 0.2)',
                          color: '#FFFFFF',
                          fontSize: '13px',
                          outline: 'none'
                        }}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                        PHONE / WHATSAPP *
                      </label>
                      <input
                        required
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: 'rgba(13, 15, 14, 0.8)',
                          border: '1px solid rgba(191, 197, 195, 0.2)',
                          color: '#FFFFFF',
                          fontSize: '13px',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-technology" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                      TECHNOLOGY OF INTEREST
                    </label>
                    <select
                      id="contact-technology"
                      name="technology"
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: 'rgba(13, 15, 14, 0.8)',
                        border: '1px solid rgba(191, 197, 195, 0.2)',
                        color: '#FFFFFF',
                        fontSize: '13px',
                        outline: 'none'
                      }}
                    >
                      <option value="turnkey-cbg">Turnkey Bio-CBG EPC Plant (Uzzala)</option>
                      <option value="plug-flow">Arciplug® Plug Flow Digestion for Agri-Residue</option>
                      <option value="cstr">CSTR Continuous Anaerobic Digester</option>
                      <option value="psa-purif">PSA / VPSA Biogas Purification Plant (Airshuddhi)</option>
                      <option value="h2s">H2S Biological & Chemical Scrubber</option>
                      <option value="nitrogen">PSA Nitrogen Gas Generation Plant</option>
                      <option value="oxygen">PSA Oxygen Gas Generation Plant</option>
                      <option value="membrane">Membrane Biogas Separation Skid</option>
                      <option value="compressor">CNG Booster Compressor (250 BAR)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-details" style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'rgba(191,197,195,0.7)', marginBottom: '6px' }}>
                      FEEDSTOCK TYPE & DAILY CAPACITY / DETAILS
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      name="details"
                      placeholder="e.g. 50 TPD pressmud / cow dung, seeking 5 TPD CBG output with automotive bottling..."
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: 'rgba(13, 15, 14, 0.8)',
                        border: '1px solid rgba(191, 197, 195, 0.2)',
                        color: '#FFFFFF',
                        fontSize: '13px',
                        outline: 'none',
                        resize: 'vertical'
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '14px',
                      borderRadius: '8px',
                      background: 'linear-gradient(135deg, #497D57 0%, #2f5439 100%)',
                      border: '1px solid rgba(73, 125, 87, 0.6)',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 16px rgba(73, 125, 87, 0.35)',
                      transition: 'all 0.25s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                  >
                    <span>Continue in Email App</span>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer
          style={{
            borderTop: '1px solid rgba(191, 197, 195, 0.15)',
            background: '#070908',
            padding: '48px 48px 36px',
            zIndex: 10,
            position: 'relative'
          }}
        >
          <div
            style={{
              maxWidth: '1440px',
              margin: '0 auto',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px'
            }}
          >
            <div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.04em' }}>
                UZZALA BIO ENERGY SOLUTIONS × AIRSHUDDHI ENGINEERS
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(191, 197, 195, 0.6)', marginTop: '4px' }}>
                Renewable Bio-CBG Turnkey EPC, Anaerobic Digestion & Precision Industrial Gas Systems
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(191, 197, 195, 0.5)' }}>
              © {new Date().getFullYear()} Uzzala Bio Energy Solutions & Airshuddhi Engineers. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
