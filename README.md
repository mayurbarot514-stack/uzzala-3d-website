# Uzzala Bio Energy × Airshuddhi Engineers
## Premium 3D Scroll-Based Industrial Experience

A cinematic, interactive 3D web experience combining the turnkey Bio-CBG engineering of **Uzzala Bio Energy Solutions** with the precision gas purification and PSA separation technologies of **Airshuddhi Engineers**.

---

### Tech Stack
- **Framework:** React 18
- **Build Tool:** Vite 6
- **3D Engine:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animation & Physics:** GSAP 3, GSAP ScrollTrigger
- **Smooth Scroll:** Lenis Smooth Scroll
- **Icons:** Lucide React

---

### How to Run

1. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

3. **Build for production:**
   ```bash
   npm run build
   ```

---

### Phase 1 Features Completed:
- **Project Foundation:** Modern React + Vite structure with CSS custom variables, luxury industrial color palette (Ivory `#F5F5F0`, Deep Charcoal `#151817`, Industrial Silver `#BFC5C3`, Sustainable Green `#497D57`).
- **Telemetry Preloader (`LoadingScreen.jsx`):** Industrial calibration screen simulating digital twin parameters and asset loading.
- **Minimal Navigation (`Navbar.jsx`):** Frosted glass luxury header featuring dual corporate identity and telemetry status badges.
- **Cinematic Hero (`HeroSection.jsx`):** Full-screen opening typography, technical metrics ticker (CSTR Digesters, 98.8% CH4 Purity, IS 16087 automotive standard compliance, <5 PPM H2S scrubbers), and animated scroll indicator.
- **Procedural 3D Plant Environment (`IndustrialPlant.jsx`):**
  - Stainless steel CSTR Anaerobic Digester with green collector dome, top agitator motor, inspection rings, and 3D telemetry tags.
  - Secondary buffer digester tank.
  - Airshuddhi twin PSA (Pressure Swing Adsorption) towers with interconnecting chrome manifolds and gauges.
  - H2S chemical/biological scrubber column with catwalk rings.
  - 250 BAR spherical Bio-CNG storage tank (Hortonsphere) with structural lattice.
  - Flaring stack with dynamic flame and warning beacon.
  - Industrial pipe racks, concrete foundation plinths, and ambient particle emissions.
- **Scroll-Controlled Camera Rig (`PlantCanvas.jsx`):** GSAP ScrollTrigger + Lenis smooth scroll bridge translating scroll progression into seamless cinematic camera interpolation across plant subsystems.
