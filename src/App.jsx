import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./styles.css";

/* ------------------------------------------------------------------ */
/*  CONTENT (100% preserved from Green Power Solution Company Profile) */
/* ------------------------------------------------------------------ */
const CO = {
  name: "Green Power Solution",
  shortName: "GPS",
  tag: "Bright Idea Bright Solution",
  profileLabel: "Company Profile",
  address:
    "New No: 200, 1st Floor, G.S Mahal Near, Arcot Main Road, Eriyur, Alamelumangapuram, Sathuvachari, Vellore, Tamil Nadu 632009.",
  kanchipuramAddress:
    "No. 35A, V.C Paramasivam Street, Near Renugambal Temple, Kanchipuram - 631502.",
  mail: "greenpowersolution23@gmail.com",
  phones: ["9003321139", "8072400478"],
  landline: "044-46257011",
  gst: "33ATRPT3720E1ZM",
  pan: "ATRPT3720E",
};

const STORY_PARAGRAPHS = [
  "Founded in 2022 in Vellore, Tamil Nadu, Green Power Solution set its foot as an Electrical Supply and Equipment Trading and Services Company. Over the years, the company has earned a reputation for excellence and professionalism for continuously striving to meet and even exceed standards which set the climate for a sustainable business relationship with its clients.",
  "As an Electrical Solution Specialist, we offer electrical power products ranging from Switch Gears, Breakers, Transformers, Panel Boards, Power Meters, and Switches. The company also offers control products such as Variable Frequency Drive.",
  "Our team is composed of technically skilled and highly dedicated personnel working cohesively to promote value-added solutions with a competitive pricing structure to suit your needs.",
  "We also engage in Electrical Product Installations, Testing and Commissioning, Preventive Maintenance, Automation, and Energy Saving Solutions. Our commitment is to deliver outstanding results that will exceed your expectations.",
  "We partner with some of the biggest manufacturers in the electrical industry to ensure high-quality products. L&T Switchgear is now Lauritz Knudsen — one of the trusted brands that we carry. Moreover, we continuously look for new products and enhance our services to serve our customers better.",
  "We look forward to providing our services and products to your company. Rest assured that we live by our service commitment: Delivering Results, Exceeding Expectations.",
];

const AIM_CONTENT = {
  lead: "Our aim is to provide safe, reliable, and innovative electrical solutions that power homes, businesses, and communities.",
  body: "We are committed to excellence in service, sustainability in practice, and integrity in every connection we make. Through cutting-edge technology and skilled professionals, we strive to be the trusted partner in all electrical needs—from installation and maintenance to energy-efficient upgrades and emergency support.",
  goal: "To deliver safe, high-quality, and reliable electrical services that meet our customers' needs and exceed their expectations.",
};

const VISION_INTRO =
  "Green Power Solution firmly believes that electricity is the cornerstone of a high-quality life. There will be a never-ending need for products and services to harness and maximize its full potential and use. In doing so, we will be the best-in-class provider of topnotch electrical products and services.";

const VISION = [
  [
    "Our Customers",
    [
      "As a dependable and reliable distributor and seller of electrical power and control products and services",
      "As a proactive company capable of competing in all facets of the marketplace through constant improvement and innovation",
      "As a family-owned business that satisfies customers with easy and hassle-free transactions",
    ],
  ],
  [
    "Our Employees",
    [
      "As an employer who guarantees a safe working environment",
      "As an employer who engages in training to help employees progress in their personal and professional growth",
    ],
  ],
  [
    "Our Suppliers",
    ["As a creative, experienced and top seller of electrical products in the industry"],
  ],
  [
    "Our Industry",
    [
      "As a business that makes a difference to the quality of life through the impact of excellent products, services, and solutions",
    ],
  ],
];

const SERVICES = [
  "Servicing and Repairing of Low Voltage and High Voltage Switchgears (ACB / VCB)",
  "Retrofit Solution of Low Voltage and High Voltage Panel and Switchgears",
  "Testing and Commissioning of Low Voltage and High Voltage Panels",
  "Testing and Commissioning of CT, PT & Power Transformers",
  "Maintenance and Testing of Switchyards",
  "Retrofit, Testing and Commissioning of Protection Relays",
  "Trouble Shooting and Correction of APFC Panels, All Type Meter Installation & Programming",
  "Thermal Imaging, Power Quality and Harmonic Study Analysis",
  "Trouble Shooting and Correction of AHF Panels & Installation Programming",
];

const SCOPE = [
  "We Are Attending All Warranty Calls for Product Complaints (Electrical & Mechanical Faults)",
  "Non-Warranty Calls Attended for Paid Basis As Per L&T Norms",
  "We Are Taking AMC (Annual Maintenance Contract) For MV Panels & Switchgears",
  "Design And Installation of Power Factor Correction Systems",
  "Automation Using PLC & Drives",
  "Retrofitting Work for Old Unit Remove & New Unit Fixing Work (ACB's, MCCB's, SDF & MV Panels)",
  "Bus Bar Duct Lining Work & Cable Lining Work",
  "All Types of Multifunction Meters, Demand Control Meters Install & Programming Work",
  "Panel Control Wiring Modification & Rewiring Work",
  "All Types of Electrical Products Servicing Work",
];

const SALES_PRODUCTS = [
  "Air Circuit Breakers",
  "Vacuum Circuit Breakers",
  "Contactors",
  "Moulded Case Circuit Breakers",
  "On Load Changeover Switch-Disconnectors / CZ Bypass Switch & Switch Disconnectors",
  "Protection Relays / Metering Devices / Digital Panel Meters",
  "Motor Starters / iMMR - Intelligent Motor Management Relay",
  "AC Drives / Digital Soft Starters",
  "Smart Comm Digital Architecture / (PLC) & Human Machine Interface",
  "Power Quality Solutions – Components / AHF & ASVG",
];

const BRAND_LOGOS = [
  { code: "ABB", name: "ABB", color: "#ff000f" },
  { code: "LK", name: "Lauritz Knudsen Electrical & Automation (formerly L&T Switchgear)", color: "#0055a5" },
  { code: "SIEMENS", name: "Siemens", color: "#009999" },
  { code: "SE", name: "Schneider Electric", color: "#3dcd58" },
  { code: "EATON", name: "Eaton", color: "#005eb8" },
  { code: "HITACHI", name: "Hitachi Energy", color: "#e60027" },
  { code: "CG", name: "CG Power & Industrial Solutions", color: "#1c4e9c" },
  { code: "BHEL", name: "Bharat Heavy Electricals Limited (BHEL)", color: "#0072bc" },
  { code: "GE", name: "GE Vernova T&D India", color: "#006f62" },
  { code: "MITSUBISHI", name: "Mitsubishi Electric", color: "#e60012" },
  { code: "TOSHIBA", name: "Toshiba Transmission & Distribution Systems", color: "#e61e1e" },
  { code: "FUJI", name: "Fuji Electric", color: "#0068b7" },
  { code: "legrand", name: "Legrand", color: "#ef3340" },
  { code: "HAVELLS", name: "Havells", color: "#d71920" },
  { code: "KEC", name: "Kirloskar Electric", color: "#007a3d" },
  { code: "C&S", name: "C&S Electric", color: "#0055a2" },
  { code: "BCH", name: "BCH Electric", color: "#d9232a" },
  { code: "hager", name: "Hager", color: "#0070ba" },
  { code: "socomec", name: "Socomec", color: "#004b93" },
  { code: "CHINT", name: "Chint", color: "#0066b3" },
  { code: "LS", name: "LS Electric", color: "#0b3d91" },
  { code: "RITTAL", name: "Rittal", color: "#e20074" },
  { code: "TRICOLITE", name: "Tricolite Electrical Industries", color: "#1f6fb2" },
  { code: "LUCY", name: "Lucy Electric", color: "#004990" },
  { code: "HYUNDAI", name: "Hyundai Electric", color: "#0057a8" },
  { code: "Danfoss", name: "Danfoss", color: "#e2001a" },
  { code: "TERASAKI", name: "Terasaki Electric", color: "#005baa" },
  { code: "LOVATO", name: "Lovato Electric", color: "#0066b2" },
  { code: "INDO ASIAN", name: "Indo Asian", color: "#ed1c24" },
  { code: "HPL", name: "HPL Electric & Power", color: "#0054a6" },
];

const HARMONIC_PARAGRAPHS = [
  "Explore the harmonic profile of your electrical system with our specialized harmonic study services. Our study analysis identifies and provides solutions for harmonic issues, ensuring efficient operation and compliance with industry standards.",
  "Leveraging advanced simulation tools, we develop customized strategies to reduce harmonic distortion, protect equipment, and optimize overall system performance. Partner with us to proactively address harmonic complexities and fortify the resilience of your operations.",
];

const CATS = [
  "All",
  "Breakers",
  "Switching",
  "Protection & Metering",
  "Power Quality",
  "Drives & Starters",
  "Distribution",
];

const PRODUCTS = [
  [39, "Air Circuit Breaker", "Breakers"],
  [40, "Air Circuit Breaker", "Breakers"],
  [41, "Circuit Breaker", "Breakers"],
  [42, "Moulded Case Circuit Breaker", "Breakers"],
  [43, "Moulded Case Circuit Breaker", "Breakers"],
  [44, "Moulded Case Circuit Breaker", "Breakers"],
  [45, "Switch Disconnector", "Switching"],
  [46, "Changeover Switch", "Switching"],
  [47, "Contactor MNX 80", "Switching"],
  [50, "Motor Protection Relay MM10", "Protection & Metering"],
  [51, "Multifunction Meter WL 4410", "Protection & Metering"],
  [52, "Automatic Power Factor Controller", "Protection & Metering"],
  [53, "Energy Meter", "Protection & Metering"],
  [60, "Digital Energy Meter", "Protection & Metering"],
  [68, "Digital Panel Meter", "Protection & Metering"],
  [54, "Heavy Duty Capacitor (Box Type)", "Power Quality"],
  [55, "Heavy Duty Capacitor (Cylindrical)", "Power Quality"],
  [56, "Power Capacitor", "Power Quality"],
  [58, "Detuned Reactor", "Power Quality"],
  [59, "Thyristor Switching Module", "Power Quality"],
  [57, "iMMR Motor Management Relay", "Drives & Starters"],
  [63, "AC Drive Nx2000+", "Drives & Starters"],
  [64, "AC Drive Sx2000", "Drives & Starters"],
  [65, "AC Drive xD1000", "Drives & Starters"],
  [66, "Digital Soft Starter EMX4e", "Drives & Starters"],
  [67, "Digital Soft Starter", "Drives & Starters"],
  [69, "Miniature Circuit Breaker", "Distribution"],
  [70, "Distribution Board", "Distribution"],
];

const NAV = [
  ["story", "Story"],
  ["vision", "Vision"],
  ["services", "Services"],
  ["products", "Products"],
  ["key-customers", "Key Customer"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];

const KEY_CUSTOMERS = [
  {
    id: 1,
    name: "ICF Furnishing / Shell",
    sub: "Villivakkam",
    color: "#1b3f8b",
    type: "rail",
    mark: "ICF",
  },
  {
    id: 2,
    name: "CMRL",
    sub: "Chennai Metro Rail",
    color: "#00798c",
    type: "metro",
    mark: "CMRL",
  },
  {
    id: 3,
    name: "Kamaraj Port",
    sub: "Ennore",
    color: "#0a4c86",
    type: "port",
    mark: "KPL",
  },
  {
    id: 4,
    name: "Malladi Drugs & Pharmaceuticals Pvt Ltd",
    sub: "Unit 1, Unit 2 & Unit 3",
    color: "#0f7a45",
    type: "pharma",
    mark: "MDPL",
  },
  {
    id: 5,
    name: "Flender",
    sub: "Industrial Drives & Gear Systems",
    color: "#c8102e",
    type: "gear",
    mark: "FLENDER",
  },
  {
    id: 6,
    name: "Lotus Footwear Enterprises Pvt Ltd",
    sub: "Unit 1 & Unit 2 (LU1, LU2, EW1)",
    color: "#b8295c",
    type: "lotus",
    mark: "LOTUS",
  },
  {
    id: 7,
    name: "India Thindivanam Footwear Pvt Ltd",
    sub: "TD1",
    color: "#1d4ed8",
    type: "wing",
    mark: "ITF",
  },
  {
    id: 8,
    name: "Thirumalai Chemicals",
    sub: "Industrial Petrochemicals",
    color: "#0369a1",
    type: "chem",
    mark: "TCL",
  },
  {
    id: 9,
    name: "Brakes India Pvt Ltd",
    sub: "Sholinghur",
    color: "#b91c1c",
    type: "rotor",
    mark: "BRAKES INDIA",
  },
  {
    id: 10,
    name: "Tidel Neo",
    sub: "Vellore",
    color: "#0f766e",
    type: "tower",
    mark: "TIDEL",
  },
  {
    id: 11,
    name: "Jailani Beevi Agro Food",
    sub: "Vandavasi",
    color: "#15803d",
    type: "agro",
    mark: "JB AGRO",
  },
  {
    id: 12,
    name: "Meenakshi College of Engineering",
    sub: "Academic Institution",
    color: "#7c2d12",
    type: "crest",
    mark: "MCE",
  },
  {
    id: 13,
    name: "Hyundai",
    sub: "Automotive Manufacturing",
    color: "#002c5f",
    type: "hyundai",
    mark: "HYUNDAI",
  },
  {
    id: 14,
    name: "Appasamy Associates Pvt Ltd",
    sub: "Pondicherry",
    color: "#0284c7",
    type: "optics",
    mark: "AAPL",
  },
  {
    id: 15,
    name: "Motherson Polymer Solutions",
    sub: "Oragadam",
    color: "#dc2626",
    type: "motherson",
    mark: "MOTHERSON",
  },
  {
    id: 16,
    name: "KIML",
    sub: "Oragadam",
    color: "#1e40af",
    type: "hex",
    mark: "KIML",
  },
  {
    id: 17,
    name: "Motherson Elastomer",
    sub: "Oragadam",
    color: "#991b1b",
    type: "motherson",
    mark: "MOTHERSON",
  },
  {
    id: 18,
    name: "Nippon Steel",
    sub: "Oragadam",
    color: "#0f3d7a",
    type: "steel",
    mark: "NIPPON",
  },
  {
    id: 19,
    name: "ArcelorMittal Nippon Steel",
    sub: "Oragadam",
    color: "#ea580c",
    type: "amns",
    mark: "AM/NS",
  },
];

/* ------------------------------------------------------------------ */
/*  3D SCENE: scroll-only animation (pauses cleanly when idle)         */
/* ------------------------------------------------------------------ */
function gearShape(teeth, r1, r2, hole) {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const pts = [];
  for (let t = 0; t < teeth; t++) {
    const a = t * step;
    [
      [r1, 0],
      [r2, 0.18],
      [r2, 0.46],
      [r1, 0.64],
    ].forEach(([r, k]) =>
      pts.push([Math.cos(a + k * step) * r, Math.sin(a + k * step) * r])
    );
  }
  s.moveTo(...pts[0]);
  pts.slice(1).forEach((p) => s.lineTo(...p));
  s.closePath();
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  s.holes.push(h);
  return s;
}

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k) => 1 - Math.pow(1 - k, 3);

function Scene({ S }) {
  const ref = useRef();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const lite = innerWidth < 860 || matchMedia("(pointer: coarse)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !lite,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.5 : 2));
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03110a, 0.03);
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.set(0, 0, 10);

    scene.add(new THREE.AmbientLight(0x88ffbb, 0.72));
    const l1 = new THREE.PointLight(0x2fd35a, 110, 40);
    l1.position.set(-6, 4, 5);
    const l2 = new THREE.PointLight(0xf58a1f, 100, 40);
    l2.position.set(6, -3, 4);
    scene.add(l1, l2);

    const rig = new THREE.Group();
    scene.add(rig);

    const gear = new THREE.Mesh(
      new THREE.ExtrudeGeometry(gearShape(16, 2.7, 3.35, 1.7), {
        depth: 0.5,
        bevelEnabled: true,
        bevelThickness: 0.09,
        bevelSize: 0.09,
        bevelSegments: 3,
        curveSegments: lite ? 12 : 24,
      }),
      new THREE.MeshStandardMaterial({
        color: 0xf58a1f,
        metalness: 0.7,
        roughness: 0.32,
        emissive: 0x6a2e00,
        emissiveIntensity: 0.7,
      })
    );
    gear.geometry.center();
    rig.add(gear);

    const bs = new THREE.Shape();
    [
      [0.35, 1.5],
      [-0.65, -0.1],
      [-0.05, -0.1],
      [-0.4, -1.6],
      [0.75, 0.35],
      [0.12, 0.35],
    ].forEach(([x, y], i) => (i ? bs.lineTo(x, y) : bs.moveTo(x, y)));
    bs.closePath();

    const bolt = new THREE.Mesh(
      new THREE.ExtrudeGeometry(bs, {
        depth: 0.35,
        bevelEnabled: true,
        bevelSize: 0.04,
        bevelThickness: 0.04,
        bevelSegments: 2,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x2fd35a,
        emissive: 0x12a83e,
        emissiveIntensity: 1,
        metalness: 0.3,
        roughness: 0.3,
      })
    );
    bolt.geometry.center();
    rig.add(bolt);

    const ringG = new THREE.Mesh(
      new THREE.TorusGeometry(4.1, 0.03, 12, lite ? 96 : 160),
      new THREE.MeshBasicMaterial({ color: 0x2fd35a, transparent: true, opacity: 0.55 })
    );
    const ringO = new THREE.Mesh(
      new THREE.TorusGeometry(4.6, 0.02, 12, lite ? 96 : 160),
      new THREE.MeshBasicMaterial({ color: 0xf58a1f, transparent: true, opacity: 0.4 })
    );
    ringG.rotation.x = 1.1;
    ringO.rotation.y = 1.0;
    rig.add(ringG, ringO);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.2, 1),
      new THREE.MeshBasicMaterial({
        color: 0x2fd35a,
        wireframe: true,
        transparent: true,
        opacity: 0.32,
      })
    );
    wire.position.set(-7, 3, -4);
    scene.add(wire);

    const N = lite ? 380 : 1000;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 36;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(
      pg,
      new THREE.PointsMaterial({
        color: 0x5dff8a,
        size: lite ? 0.06 : 0.045,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(dust);

    let lw = 0;
    let lh = 0;
    const renderFrame = (snap = false) => {
      if (snap) {
        S.sp = S.p;
        S.shp = S.hp;
      } else {
        S.sp += (S.p - S.sp) * 0.14;
        S.shp += (S.hp - S.shp) * 0.14;
      }

      const hp = S.shp;
      const sp = S.sp;
      const q = clamp((sp - S.pe) / Math.max(1 - S.pe, 0.001));
      const mob = innerWidth < 860;
      const short = innerHeight < 560;
      const a = 0.55 + 0.45 * ease(clamp(hp / 0.4));

      gear.position.z = -(1 - a) * 6;
      gear.rotation.x = (1 - a) * 1.1;
      bolt.position.y = (1 - a) * 5.5;
      bolt.rotation.y = (1 - a) * Math.PI * 2;
      ringG.scale.setScalar(1 + (1 - a) * 1.8);
      ringO.scale.setScalar(1 + (1 - a) * 2.5);
      ringG.material.opacity = 0.55 * a;
      ringO.material.opacity = 0.4 * a;

      // Mobile places centerpiece cleanly in upper hero area; desktop keeps it right-balanced
      const tx = mob ? Math.sin(q * Math.PI * 3.5) * 0.9 : 3.4 * Math.cos(q * Math.PI * 3);
      const ty = mob ? (short ? 1.8 : 2.35) : Math.sin(q * Math.PI * 4) * 0.85;
      const dim = ease(clamp(q * 7));
      canvas.style.opacity = (1 - 0.62 * dim).toFixed(3);

      const baseScale = mob ? (short ? 0.36 : 0.44) : 1;
      const sc = baseScale * (1 - 0.18 * dim);
      rig.position.set(tx, ty, 0);
      rig.scale.setScalar(sc);

      // Strictly scroll-driven rotation & lighting (zero motion when scroll is idle)
      const scrollDrive = reduce ? 0 : hp * Math.PI * 2 + q * Math.PI * 1.4;
      rig.rotation.y = scrollDrive;
      rig.rotation.x = Math.sin(sp * Math.PI * 2) * 0.18;
      gear.rotation.z = reduce ? 0 : hp * Math.PI * 8 + q * Math.PI * 5;
      bolt.scale.setScalar(1 + Math.sin(sp * Math.PI * 8) * 0.04);
      ringG.rotation.z = -q * 3.2 - hp * 2.2;
      ringO.rotation.z = q * 2.4 + hp * 2.0;
      wire.rotation.x = sp * 4.5;
      wire.rotation.y = sp * 2.5;
      dust.rotation.y = sp * 1.8;
      dust.rotation.x = sp * 0.6;
      dust.position.z = hp * 4.5;

      cam.position.z = 10 - hp * 1.4 - q * 0.5;
      cam.position.y = -q * 1.0;
      cam.lookAt(0, 0, 0);

      l1.position.x = -6 + Math.sin(sp * Math.PI * 4) * 2.5;
      l2.position.y = -3 + Math.cos(sp * Math.PI * 4) * 2.2;

      renderer.render(scene, cam);
    };

    const size = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      if (w === lw && Math.abs(h - lh) < 2) return;
      lw = w;
      lh = h;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      renderFrame(true);
    };

    let raf = 0;
    const tick = () => {
      renderFrame(false);
      const settled =
        Math.abs(S.p - S.sp) < 0.00018 && Math.abs(S.hp - S.shp) < 0.00018;
      if (!settled && !reduce) {
        raf = requestAnimationFrame(tick);
      } else {
        renderFrame(true);
        raf = 0;
      }
    };

    S.wakeScene = () => {
      if (reduce) {
        renderFrame(true);
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    size();
    renderFrame(true);
    addEventListener("resize", size);

    return () => {
      S.wakeScene = null;
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose?.();
      });
      renderer.dispose();
    };
  }, [S]);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  Scroll-triggered UI Helpers                                        */
/* ------------------------------------------------------------------ */
function Num({ to, label, suffix = "" }) {
  const [v, setV] = useState(0);
  const el = useRef();

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setV(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1100;
        const step = (now) => {
          const k = Math.min((now - t0) / dur, 1);
          setV(Math.round(ease(k) * to));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <div ref={el} className="stat rv">
      <b>
        {v}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

function Tilt({ children, className, onClick }) {
  const r = useRef();
  const mv = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const b = r.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    r.current.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${
      -y * 10
    }deg) translateZ(6px)`;
  };
  const lv = () => {
    if (r.current) r.current.style.transform = "";
  };
  return (
    <div
      ref={r}
      className={className}
      onPointerMove={mv}
      onPointerLeave={lv}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

function CustomerMark({ type, color, mark }) {
  const icon = () => {
    switch (type) {
      case "rail":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="14" />
            <circle cx="24" cy="24" r="6" />
            <path d="M24 10v8M24 30v8M10 24h8M30 24h8M14 38h20" />
          </g>
        );
      case "metro":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="13" y="10" width="22" height="24" rx="5" />
            <path d="M13 24h22M18 34l-3 5M30 34l3 5" />
            <circle cx="19" cy="29" r="1.5" fill={color} />
            <circle cx="29" cy="29" r="1.5" fill={color} />
          </g>
        );
      case "port":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="14" r="3" />
            <path d="M24 17v18M17 21h14M13 28c2 5 6 7 11 7s9-2 11-7M10 38c4-2 8-2 14 0s10 2 14 0" />
          </g>
        );
      case "pharma":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="24,8 37,16 37,32 24,40 11,32 11,16" />
            <path d="M24 17v14M17 24h14" />
          </g>
        );
      case "gear":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="11" />
            <circle cx="24" cy="24" r="4" />
            <path d="M24 9v4M24 35v4M9 24h4M35 24h4M13.5 13.5l3 3M31.5 31.5l3 3M34.5 13.5l-3 3M16.5 31.5l-3 3" />
          </g>
        );
      case "lotus":
        return (
          <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 10c4 5 5 11 0 18-5-7-4-13 0-18z" />
            <path d="M24 28c-6-2-11-7-12-13 5 1 10 5 12 13z" />
            <path d="M24 28c6-2 11-7 12-13-5 1-10 5-12 13z" />
            <path d="M12 34c4 2 8 3 12 3s8-1 12-3" />
          </g>
        );
      case "wing":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 30c6-9 16-14 28-14-4 6-10 10-18 11l12 6H12z" />
          </g>
        );
      case "chem":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="24,9 36,16 36,30 24,37 12,30 12,16" />
            <circle cx="24" cy="23" r="5" />
            <path d="M24 9v9M36 30l-7.5-4.3M12 30l7.5-4.3" />
          </g>
        );
      case "rotor":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="14" />
            <circle cx="24" cy="24" r="5" />
            <path d="M33 13a14 14 0 0 1 4 14l-5-1.5" strokeWidth="3" />
          </g>
        );
      case "tower":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 38V14l10-4v28M22 18l14 4v16M10 38h28M16 19h2M16 25h2M28 25h3M28 31h3" />
          </g>
        );
      case "agro":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 38V14" />
            <path d="M24 22c-6-1-10-5-10-10 5 1 9 4 10 10z" />
            <path d="M24 28c6-1 10-5 10-10-5 1-9 4-10 10z" />
            <path d="M13 38h22" />
          </g>
        );
      case "crest":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 12h24v12c0 8-12 14-12 14s-12-6-12-14V12z" />
            <path d="M17 20l7-3 7 3-7 3-7-3zM24 23v7" />
          </g>
        );
      case "hyundai":
        return (
          <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="24" cy="24" rx="16" ry="11" />
            <path d="M18 17l-3 14M33 17l-3 14M16.5 24h15" />
          </g>
        );
      case "optics":
        return (
          <g fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 24s6-10 15-10 15 10 15 10-6 10-15 10S9 24 9 24z" />
            <circle cx="24" cy="24" r="4.5" />
          </g>
        );
      case "motherson":
        return (
          <g fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 34V15l7 10 6-10 6 10 7-10v19" />
          </g>
        );
      case "hex":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="16,11 32,11 39,24 32,37 16,37 9,24" />
            <path d="M19 18v12M19 24l9-6M19 24l9 6" />
          </g>
        );
      case "steel":
        return (
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 13h22M13 35h22M19 13v22M29 13v22" />
            <path d="M11 24h26" strokeOpacity="0.45" />
          </g>
        );
      default:
        return (
          <g fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 31c5-11 21-11 26 0" />
            <path d="M14 23l10-9 10 9" />
            <path d="M10 35h28" />
          </g>
        );
    }
  };

  return (
    <div className="kc-logo" style={{ "--kc-accent": color }} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="kc-svg">
        {icon()}
      </svg>
      <span className="kc-mark">{mark}</span>
    </div>
  );
}

function Row({ label, d, i, children }) {
  return (
    <div className="crow rv" style={{ "--d": `${i * 80}ms` }}>
      <span className="ico" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={d} />
        </svg>
      </span>
      <div>
        <h3>{label}</h3>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */
export default function App() {
  const S = useRef({ p: 0, sp: 0, hp: 0, shp: 0, pe: 0.3, wakeScene: null }).current;
  const bar = useRef();
  const gal = useRef();
  const track = useRef();
  const galFill = useRef();
  const galCount = useRef();
  const pin = useRef();
  const cue = useRef();
  const c1 = useRef();
  const c2 = useRef();
  const c3 = useRef();
  const grid = useRef();
  const mqTrack = useRef();
  const brandMarquee = useRef();
  const brandTrack = useRef();
  const brandPauseUntil = useRef(0);
  const a1 = useRef();
  const a2 = useRef();
  const a3 = useRef();

  const [cat, setCat] = useState("All");
  const [lb, setLb] = useState(null); // { type: 'gallery', index } | { type: 'product', src, title, cat }
  const [menu, setMenu] = useState(false);

  /* Close mobile drawer / lightbox on Escape & keyboard arrows */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        setLb(null);
      } else if (lb?.type === "gallery") {
        if (e.key === "ArrowRight") {
          setLb((cur) =>
            cur?.type === "gallery" ? { type: "gallery", index: (cur.index % 9) + 1 } : cur
          );
        } else if (e.key === "ArrowLeft") {
          setLb((cur) =>
            cur?.type === "gallery"
              ? { type: "gallery", index: ((cur.index - 2 + 9) % 9) + 1 }
              : cur
          );
        }
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [lb]);

  /* Lock background scroll when lightbox or mobile drawer is open */
  useEffect(() => {
    document.documentElement.style.overflow = lb || menu ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [lb, menu]);

  /* Scroll-only engine: hero captions, progress bar, grid parallax, marquee scrub, aurora shift, gallery scrub */
  useEffect(() => {
    let raf = 0;

    const cap = (el, hp, a, b) => {
      if (!el) return;
      const o = clamp((hp - a) / 0.07) * clamp((b - hp) / 0.07);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0,${((1 - o) * 30).toFixed(1)}px,0)`;
      el.style.pointerEvents = o > 0.5 ? "auto" : "none";
    };

    const upd = () => {
      raf = 0;
      const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
      S.p = clamp(scrollY / max);

      if (bar.current) bar.current.style.transform = `scaleX(${S.p})`;
      if (grid.current) {
        grid.current.style.transform = `translate3d(0,${-((scrollY * 0.14) % 64)}px,0)`;
      }
      // Subtle scroll-driven aurora drift (idle when not scrolling)
      if (a1.current) {
        a1.current.style.transform = `translate3d(${(S.p * 14).toFixed(2)}vmax, ${(
          S.p * 10
        ).toFixed(2)}vmax, 0)`;
      }
      if (a2.current) {
        a2.current.style.transform = `translate3d(${(-S.p * 12).toFixed(2)}vmax, ${(
          -S.p * 9
        ).toFixed(2)}vmax, 0)`;
      }
      if (a3.current) {
        a3.current.style.transform = `translate3d(${(-S.p * 10).toFixed(2)}vmax, ${(
          S.p * 8
        ).toFixed(2)}vmax, 0)`;
      }

      // Scroll-driven marquee (moves only while scrolling)
      if (mqTrack.current) {
        const half = mqTrack.current.scrollWidth / 2 || 1;
        const shift = (scrollY * 0.45) % half;
        mqTrack.current.style.transform = `translate3d(${-shift}px,0,0)`;
      }

      const pe = pin.current;
      if (pe) {
        const pr = pe.getBoundingClientRect();
        const span = Math.max(pe.offsetHeight - innerHeight, 1);
        S.hp = clamp(-pr.top / span);
        S.pe = span / max;
        cap(c1.current, S.hp, -1, 0.28);
        cap(c2.current, S.hp, 0.26, 0.64);
        cap(c3.current, S.hp, 0.62, 1.3);
        if (cue.current) {
          const co = clamp(1 - S.hp * 9);
          cue.current.style.opacity = co.toFixed(3);
          cue.current.style.transform = `translate3d(0,${((1 - co) * 14).toFixed(1)}px,0)`;
        }
      }

      const g = gal.current;
      if (g && track.current) {
        const r = g.getBoundingClientRect();
        const span = Math.max(g.offsetHeight - innerHeight, 1);
        const k = clamp(-r.top / span);
        const pad = Math.min(innerWidth * 0.08, 64);
        const travel = Math.max(track.current.scrollWidth - innerWidth + pad, 0);
        track.current.style.transform = `translate3d(${(-k * travel).toFixed(1)}px,0,0)`;
        if (galFill.current) galFill.current.style.transform = `scaleX(${Math.max(0.08, k)})`;
        if (galCount.current) {
          const idx = Math.min(9, Math.max(1, Math.round(k * 8) + 1));
          galCount.current.textContent = `${String(idx).padStart(2, "0")} / 09`;
        }
      }

      S.wakeScene?.();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(upd);
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    upd();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [S]);

  /* Scroll-triggered reveal animations (.rv) */
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".rv"));
    if (!nodes.length) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }

    // Ensure items currently in or above the viewport on render/filter-switch are visible
    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top < innerHeight * 0.94) {
        n.classList.add("in");
      } else {
        n.classList.remove("in");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          } else if (entry.boundingClientRect.top > innerHeight) {
            // Reset only when scrolled back up above it so scrolling down animates again
            entry.target.classList.remove("in");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [cat]);

  /* OEM & Brand Portfolio: seamless auto-scroll + manual drag/swipe/wheel scroll */
  useEffect(() => {
    const box = brandMarquee.current;
    const tr = brandTrack.current;
    if (!box || !tr) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paused = false;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let raf = 0;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!paused && !dragging && !reduce && now >= brandPauseUntil.current) {
        const half = tr.scrollWidth / 2;
        if (half > 0) {
          box.scrollLeft += dt * 0.055;
          if (box.scrollLeft >= half) box.scrollLeft -= half;
        }
      }
      raf = requestAnimationFrame(step);
    };

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
      dragging = false;
      box.classList.remove("dragging");
    };
    const onDown = (e) => {
      if (e.pointerType === "touch") {
        paused = true;
        return;
      }
      dragging = true;
      paused = true;
      startX = e.clientX;
      startLeft = box.scrollLeft;
      box.classList.add("dragging");
    };
    const onMove = (e) => {
      if (!dragging) return;
      box.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = () => {
      dragging = false;
      paused = false;
      box.classList.remove("dragging");
    };
    const onScrollWrap = () => {
      const half = tr.scrollWidth / 2;
      if (half > 0 && box.scrollLeft >= half) {
        box.scrollLeft -= half;
      }
    };

    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    box.addEventListener("scroll", onScrollWrap, { passive: true });
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      box.removeEventListener("scroll", onScrollWrap);
    };
  }, []);

  const nudgeBrands = (dir) => {
    const box = brandMarquee.current;
    const tr = brandTrack.current;
    if (!box || !tr) return;
    brandPauseUntil.current = performance.now() + 800;
    const half = tr.scrollWidth / 2;
    if (dir < 0 && box.scrollLeft < 300 && half > 0) {
      box.scrollLeft += half;
    }
    box.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  const list = PRODUCTS.filter((p) => cat === "All" || p[2] === cat);

  return (
    <>
      <div className="bgfx" aria-hidden="true">
        <div className="aur a1" ref={a1} />
        <div className="aur a2" ref={a2} />
        <div className="aur a3" ref={a3} />
        <div className="gridwrap">
          <div className="gridfx" ref={grid} />
        </div>
        <div className="grain" />
        <div className="vig" />
      </div>

      <Scene S={S} />
      <div className="bar" ref={bar} aria-hidden="true" />

      <header className="nav">
        <a href="#top" className="brand" onClick={() => setMenu(false)}>
          <img src="/assets/logo.png" alt="Green Power Solution logo" />
          <span className="brand-full">{CO.name}</span>
          <span className="brand-short">{CO.shortName}</span>
          <img
            className="brand-lk"
            src="/assets/lk-badge.png"
            alt="Lauritz Knudsen Electrical & Automation"
          />
        </a>

        <nav aria-label="Primary">
          {NAV.map(([id, l]) => (
            <a key={id} href={`#${id}`}>
              {l}
            </a>
          ))}
        </nav>

        <div className="navr">
          <button
            type="button"
            className={"burger" + (menu ? " open" : "")}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      {menu && (
        <div className="menu-backdrop" onClick={() => setMenu(false)}>
          <nav
            className="menu"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {l}
              </a>
            ))}
            <div className="menu-actions">
              <a className="btn sm" href={`tel:+91${CO.phones[0]}`} onClick={() => setMenu(false)}>
                Call {CO.phones[0]}
              </a>
              <a
                className="btn sm ghost"
                href={`https://wa.me/91${CO.phones[0]}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenu(false)}
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}

      <main>
        {/* PINNED HERO: scroll scrubs the 3D scene, captions and marquee */}
        <section id="top" className="pin hero" ref={pin}>
          <div className="pin-stick">
            <div className="cap c1" ref={c1}>
              <p className="kicker">
                {CO.profileLabel} · Vellore, Tamil Nadu · Lauritz Knudsen Channel Partner
              </p>
              <h1>{CO.name.toUpperCase()}</h1>
              <p className="lead">
                <strong>{CO.tag}.</strong> Electrical supply, switchgear servicing, testing and
                commissioning, automation and energy saving solutions.
              </p>
              <div className="hero-meta">
                <span>GST: {CO.gst}</span>
                <span>PAN: {CO.pan}</span>
              </div>
              <div className="cta">
                <a className="btn" href="#products">
                  See products
                </a>
                <a className="btn ghost" href="#contact">
                  Talk to our team
                </a>
              </div>
            </div>

            <div className="cap" ref={c2}>
              <p className="kicker">Our Sales Portfolio</p>
              <h2>Breakers, drives, meters and more.</h2>
              <p className="lead">
                The Lauritz Knudsen (formerly L&amp;T Switchgear) range for power and control — from
                Air Circuit Breakers and MCCBs to AC Drives, Digital Soft Starters and Power Quality
                Solutions.
              </p>
            </div>

            <div className="cap" ref={c3}>
              <p className="kicker">End-to-End Field Expertise</p>
              <h2>We service what we sell.</h2>
              <p className="lead">
                Servicing, testing, commissioning, retrofits, thermal imaging, harmonic study and
                AMC for low voltage and high voltage panels and switchgears.
              </p>
            </div>

            <div className="cue" ref={cue} aria-hidden="true">
              <span /> Scroll to explore
            </div>

            <div className="marquee" aria-hidden="true">
              <div className="marquee-track" ref={mqTrack}>
                {[...SALES_PRODUCTS, ...SALES_PRODUCTS].map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section id="story" className="sec">
          <div className="wrap">
            <div className="grid2">
              <div className="rv">
                <span className="eyebrow">Company Profile</span>
                <h2>Our Story</h2>
                <p className="tag-pill">{CO.tag}</p>
                <img
                  className="brandbanner"
                  src="/assets/lk.jpg"
                  alt="L&T Switchgear Business is now Lauritz Knudsen Electrical & Automation"
                />
              </div>
              <div className="glass pad rv" style={{ "--d": "120ms" }}>
                {STORY_PARAGRAPHS.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="stats">
              <Num to={2022} label="Founded in Vellore" />
              <Num to={10} label="Sales product lines" />
              <Num to={9} label="Core services" />
              <Num to={10} label="Scope of work areas" />
            </div>
          </div>
        </section>

        {/* AIM */}
        <section id="aim" className="sec aim">
          <div className="wrap">
            <div className="glass pad wide rv">
              <span className="eyebrow">Purpose &amp; Commitment</span>
              <h2>Our Aim</h2>
              <p className="big">{AIM_CONTENT.lead}</p>
              <p>{AIM_CONTENT.body}</p>
              <p className="aim-goal">{AIM_CONTENT.goal}</p>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section id="vision" className="sec">
          <div className="wrap">
            <span className="eyebrow rv">Future Direction</span>
            <h2 className="rv">Vision</h2>
            <p className="intro rv">{VISION_INTRO}</p>
            <p className="rec-label rv">We will be recognized by:</p>
            <div className="vgrid">
              {VISION.map(([h, items], i) => (
                <Tilt key={h} className="glass pad vcard rv">
                  <h3 style={{ "--d": `${i * 80}ms` }}>{h}</h3>
                  <ul>
                    {items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES + SCOPE */}
        <section id="services" className="sec">
          <div className="wrap">
            <span className="eyebrow rv">Technical Capabilities</span>
            <h2 className="rv">Our Services</h2>
            <div className="svc">
              {SERVICES.map((s, i) => (
                <div
                  className="svc-i rv"
                  key={s}
                  style={{
                    "--d": `${(i % 3) * 80}ms`,
                    "--svc-bg": `url('/assets/svc-${i + 1}.jpg')`,
                  }}
                >
                  <span className="svc-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{s}</p>
                </div>
              ))}
            </div>

            <div className="svc-partner glass rv">
              <img
                src="/assets/lk.jpg"
                alt="L&T Switchgear Business is now Lauritz Knudsen Electrical & Automation"
              />
              <div>
                <span className="eyebrow">Approved Service Center</span>
                <h3>L&amp;T Switchgear Business is now Lauritz Knudsen Electrical &amp; Automation</h3>
                <p>
                  Servicing &amp; AMC of LV &amp; MV Switchgear, Retrofitting of LV &amp; MV
                  Switchgear &amp; MCC, PCC Panels, Drives &amp; AHF Panel Commissioning &amp;
                  Repairing.
                </p>
              </div>
            </div>

            <div className="brand-strip rv" aria-label="Electrical & Automation Brands We Deal With">
              <div className="brand-strip-head">
                <div>
                  <span className="eyebrow">OEM &amp; Brand Portfolio</span>
                  <h3>Electrical &amp; Automation Brands We Supply &amp; Support</h3>
                </div>
                <div className="brand-ctrls">
                  <button
                    type="button"
                    aria-label="Scroll brands left"
                    onClick={() => nudgeBrands(-1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Scroll brands right"
                    onClick={() => nudgeBrands(1)}
                  >
                    ›
                  </button>
                </div>
              </div>
              <div className="brand-marquee" ref={brandMarquee} tabIndex={0}>
                <div className="brand-track" ref={brandTrack}>
                  {[...BRAND_LOGOS, ...BRAND_LOGOS].map((b, i) => (
                    <div className="brand-card" key={`${b.name}-${i}`}>
                      <span
                        className="brand-badge"
                        style={{ "--brand-accent": b.color }}
                        aria-hidden="true"
                      >
                        {b.code}
                      </span>
                      <span className="brand-name">{b.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="scope">
              <div className="scope-h rv">
                <span className="eyebrow">Execution &amp; AMC</span>
                <h2>Scope of Work</h2>
                <p>
                  From warranty calls and paid service norms to full retrofits and Annual Maintenance
                  Contracts, here is our complete operational scope.
                </p>
              </div>
              <ul className="scope-l">
                {SCOPE.map((s, i) => (
                  <li className="rv" key={s} style={{ "--d": `${(i % 2) * 70}ms` }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="sec">
          <div className="wrap">
            <span className="eyebrow rv">Lauritz Knudsen (Formerly L&amp;T Switchgear)</span>
            <h2 className="rv">Our Sales Products</h2>
            <p className="intro rv">
              Complete electrical power, control, automation and power quality portfolio supplied
              and supported by {CO.name}.
            </p>

            <div className="sales-grid">
              {SALES_PRODUCTS.map((item, i) => (
                <div
                  key={item}
                  className="sales-item rv"
                  style={{ "--d": `${(i % 3) * 60}ms` }}
                >
                  <span className="sales-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="prod-subhead rv">
              <h3>Our Main Products</h3>
              <p>Filter by equipment category or tap any product image to inspect closer.</p>
            </div>

            <div className="tabs rv" role="tablist" aria-label="Product categories">
              {CATS.map((c) => (
                <button
                  type="button"
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  className={cat === c ? "on" : ""}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="pgrid">
              {list.map(([id, n, c], i) => (
                <Tilt
                  key={`${cat}-${id}`}
                  className="pcard rv"
                  onClick={() =>
                    setLb({
                      type: "product",
                      src: `/assets/p${id}.jpg`,
                      title: n,
                      cat: c,
                    })
                  }
                >
                  <div className="pimg" style={{ "--d": `${(i % 4) * 60}ms` }}>
                    <img loading="lazy" src={`/assets/p${id}.jpg`} alt={n} />
                  </div>
                  <h3>{n}</h3>
                  <span>{c}</span>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* KEY CUSTOMER */}
        <section id="key-customers" className="sec">
          <div className="wrap">
            <span className="eyebrow rv">Clientele &amp; Trusted Partnerships</span>
            <h2 className="rv">Key Customer</h2>
            <p className="intro rv">
              Proudly serving 19+ leading industrial, infrastructure, automotive, healthcare,
              chemical, footwear and institutional customers across Tamil Nadu and Pondicherry.
            </p>
            <div className="kc-grid">
              {KEY_CUSTOMERS.map((c, i) => (
                <div
                  key={c.id}
                  className="glass kc-card rv"
                  style={{ "--d": `${(i % 4) * 60}ms` }}
                >
                  <CustomerMark type={c.type} color={c.color} mark={c.mark} />
                  <div className="kc-info">
                    <h3>{c.name}</h3>
                    <span>{c.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HARMONIC STUDY */}
        <section id="harmonic" className="sec">
          <div className="wrap">
            <div className="grid2">
              <div className="rv">
                <span className="eyebrow">Power System Diagnostics</span>
                <h2>Harmonic Study and Power Quality Solutions</h2>
              </div>
              <div className="glass pad rv" style={{ "--d": "120ms" }}>
                {HARMONIC_PARAGRAPHS.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY: scroll-driven horizontal track */}
        <section id="gallery" className="gal" ref={gal}>
          <div className="gal-stick">
            <div className="gal-head">
              <div>
                <span className="eyebrow">Field Work &amp; Commissioning</span>
                <h2 className="gal-h">Our Gallery</h2>
              </div>
              <div className="gal-meta" aria-hidden="true">
                <span ref={galCount}>01 / 09</span>
                <div className="gal-prog">
                  <i ref={galFill} />
                </div>
              </div>
            </div>

            <div className="track" ref={track}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <figure
                  key={n}
                  role="button"
                  tabIndex={0}
                  aria-label={`View site photo ${n} of 9`}
                  onClick={() => setLb({ type: "gallery", index: n })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLb({ type: "gallery", index: n });
                    }
                  }}
                >
                  <img
                    loading="lazy"
                    src={`/assets/g${n}.jpg`}
                    alt={`Green Power Solution engineers on site ${n}`}
                  />
                  <figcaption>{String(n).padStart(2, "0")} / 09</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="sec contact">
          <div className="ct-wrap">
            <div className="ct-l rv">
              <img className="clogo" src="/assets/logo.png" alt="Green Power Solution logo" />
              <span className="eyebrow">Thank You</span>
              <h2>Let&apos;s power your next project</h2>
              <p className="big">
                {CO.name}. {CO.tag}.
              </p>
              <div className="cta">
                <a className="btn" href={`mailto:${CO.mail}`}>
                  Send an email
                </a>
                <a
                  className="btn ghost"
                  href={`https://wa.me/91${CO.phones[0]}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>
              <div className="map">
                <iframe
                  title="Green Power Solution location in Vellore"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(CO.address)}&output=embed`}
                />
              </div>
            </div>

            <div className="ct-r">
              <Row
                label="Address"
                d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
                i={0}
              >
                <div className="addr-list">
                  <div className="addr-item">
                    <b>Head Office (Vellore):</b>
                    <p>{CO.address}</p>
                    <a
                      className="lnk"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        CO.address
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions (Vellore)
                    </a>
                  </div>
                  <div className="addr-item">
                    <b>Branch Office (Kanchipuram):</b>
                    <p>{CO.kanchipuramAddress}</p>
                    <a
                      className="lnk"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        CO.kanchipuramAddress
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions (Kanchipuram)
                    </a>
                  </div>
                </div>
              </Row>

              <Row
                label="Mobile & Landline"
                d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
                i={1}
              >
                <div className="chips">
                  {CO.phones.map((p, idx) => (
                    <a key={p} href={`tel:+91${p}`}>
                      {idx === 0 ? `${p} (Primary Number)` : p}
                    </a>
                  ))}
                  <a href={`tel:${CO.landline.replace(/[^0-9]/g, "")}`}>
                    Landline: {CO.landline}
                  </a>
                </div>
              </Row>

              <Row
                label="Email"
                d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6"
                i={2}
              >
                <a className="lnk" href={`mailto:${CO.mail}`}>
                  greenpowersolution23@<wbr />gmail.com
                </a>
              </Row>

              <Row
                label="Registration"
                d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"
                i={3}
              >
                <p>
                  GST No: <b>{CO.gst}</b>
                </p>
                <p>
                  PAN No: <b>{CO.pan}</b>
                </p>
              </Row>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-eco" aria-hidden="true">
          <img src="/assets/eco.png" alt="" />
        </div>
        <div className="foot-in">
          <p>
            © {new Date().getFullYear()} {CO.name} — {CO.tag}. Vellore, Tamil Nadu.
          </p>
          <p className="foot-sub">
            GST: {CO.gst} · PAN: {CO.pan}
          </p>
        </div>
      </footer>

      {lb && (
        <div
          className="lb"
          onClick={() => setLb(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lb-close"
              aria-label="Close viewer"
              onClick={() => setLb(null)}
            >
              ✕
            </button>

            {lb.type === "gallery" ? (
              <>
                <img
                  src={`/assets/g${lb.index}.jpg`}
                  alt={`Green Power Solution site work ${lb.index}`}
                />
                <div className="lb-bar">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLb({
                        type: "gallery",
                        index: ((lb.index - 2 + 9) % 9) + 1,
                      })
                    }
                  >
                    ← Prev
                  </button>
                  <span>
                    Site Photo {String(lb.index).padStart(2, "0")} / 09
                  </span>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLb({
                        type: "gallery",
                        index: (lb.index % 9) + 1,
                      })
                    }
                  >
                    Next →
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="lb-prod-img">
                  <img src={lb.src} alt={lb.title} />
                </div>
                <div className="lb-bar single">
                  <span>
                    {lb.title} · <em>{lb.cat}</em>
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
