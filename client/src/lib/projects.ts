export type ProjectCategory = "Web" | "Product" | "Commerce" | "Brand";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  discipline: string;
  sector: string;
  location: string;
  year: string;
  timeline: string;
  services: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
  theme: {
    bg: string;
    fg: string;
    accent: string;
    soft: string;
    font: "serif" | "sans" | "wide";
    dark: boolean;
  };
  palette: { name: string; hex: string }[];
  typeface: { display: string; text: string };
}

export const projects: Project[] = [
  {
    slug: "aurel",
    name: "Aurel",
    tagline: "Private wealth, composed.",
    category: "Product",
    discipline: "Product design & engineering",
    sector: "Wealth management",
    location: "Zurich, CH",
    year: "2026",
    timeline: "14 weeks",
    services: ["Product strategy", "UX / UI design", "Design system", "Front-end engineering"],
    summary:
      "A calm, precise wealth platform that replaces forty-page PDF statements with a single living view of everything a family owns.",
    challenge:
      "Aurel's clients were reading their net worth in quarterly PDFs. The data existed, but it was scattered across custodians, asset classes and currencies, and nothing about the experience felt worthy of the relationship.",
    approach:
      "We designed around one question: “how am I doing?” A single composed balance, answered in under a second, with depth available on demand. A restrained serif identity, a tokenised design system and a React front end built for dense data and quiet motion.",
    outcome:
      "The platform launched to Aurel's full client base in one release. Advisors now open client meetings on the dashboard instead of a slide deck, and statements are generated from the same components clients see on screen.",
    metrics: [
      { value: "92%", label: "Weekly active clients" },
      { value: "0.8s", label: "Median dashboard load" },
      { value: "64", label: "System components shipped" },
    ],
    quote: {
      text: "Our clients stopped asking for the PDF. That is the highest compliment a wealth platform can receive.",
      author: "Head of Client Experience",
      role: "Aurel",
    },
    theme: { bg: "#0e2a22", fg: "#ede6d3", accent: "#c9a45c", soft: "#16382e", font: "serif", dark: true },
    palette: [
      { name: "Evergreen", hex: "#0E2A22" },
      { name: "Moss", hex: "#16382E" },
      { name: "Bullion", hex: "#C9A45C" },
      { name: "Vellum", hex: "#EDE6D3" },
    ],
    typeface: { display: "Instrument Serif", text: "Geist" },
  },
  {
    slug: "halden",
    name: "Halden",
    tagline: "Buildings that belong to their ground.",
    category: "Web",
    discipline: "Website & art direction",
    sector: "Architecture",
    location: "Oslo, NO",
    year: "2026",
    timeline: "9 weeks",
    services: ["Art direction", "Web design", "Motion", "Headless CMS build"],
    summary:
      "An editorial portfolio for a Norwegian architecture practice, built like their work: few materials, honest joints, generous light.",
    challenge:
      "Halden's previous site presented twenty years of buildings as a thumbnail grid. Competition juries and private clients alike left without understanding how the practice thinks.",
    approach:
      "We slowed the experience down. Each project opens as a sequence, from site to section to detail, with typography that behaves like captions in a monograph. A modular CMS lets the studio publish a new building in an afternoon.",
    outcome:
      "Time spent on project pages tripled, and the practice now uses the site as its primary competition submission. The system has since been extended to a printed monograph.",
    metrics: [
      { value: "3.1×", label: "Time on project pages" },
      { value: "100", label: "Lighthouse performance" },
      { value: "38", label: "Projects published by the studio" },
    ],
    quote: {
      text: "It reads the way we draw. Nothing is there that does not need to be.",
      author: "Founding Partner",
      role: "Halden Arkitekter",
    },
    theme: { bg: "#d8cfc0", fg: "#1f1d1a", accent: "#b4532a", soft: "#e7e0d4", font: "serif", dark: false },
    palette: [
      { name: "Limestone", hex: "#D8CFC0" },
      { name: "Plaster", hex: "#E7E0D4" },
      { name: "Fired clay", hex: "#B4532A" },
      { name: "Charred oak", hex: "#1F1D1A" },
    ],
    typeface: { display: "Instrument Serif", text: "Geist" },
  },
  {
    slug: "lumen",
    name: "Lumen Atelier",
    tagline: "Light, made by hand.",
    category: "Commerce",
    discipline: "Headless commerce",
    sector: "Lighting design",
    location: "Copenhagen, DK",
    year: "2025",
    timeline: "12 weeks",
    services: ["E-commerce strategy", "Web design", "3D product viewer", "Shopify headless build"],
    summary:
      "A storefront that sells hand-blown lighting the way a gallery would, in the dark and one piece at a time.",
    challenge:
      "Lumen's pendants cost as much as furniture, yet were sold through a stock theme next to free-shipping banners. The store undersold the craft and conversion reflected it.",
    approach:
      "We turned the lights off. Products are staged on near-black with a real-time viewer that lets customers dim, warm and rotate each piece. Checkout is three quiet steps on a headless Shopify stack.",
    outcome:
      "Average order value rose within the first quarter and trade enquiries, previously handled by email, now arrive through a dedicated specification flow.",
    metrics: [
      { value: "+41%", label: "Average order value" },
      { value: "2.4×", label: "Trade enquiries" },
      { value: "1.1s", label: "Largest contentful paint" },
    ],
    quote: {
      text: "For the first time the website feels like walking into the workshop at dusk.",
      author: "Creative Director",
      role: "Lumen Atelier",
    },
    theme: { bg: "#0b0a09", fg: "#f3e9d8", accent: "#f2b66d", soft: "#191613", font: "serif", dark: true },
    palette: [
      { name: "Soot", hex: "#0B0A09" },
      { name: "Umber", hex: "#191613" },
      { name: "Filament", hex: "#F2B66D" },
      { name: "Opal glass", hex: "#F3E9D8" },
    ],
    typeface: { display: "Instrument Serif", text: "Geist" },
  },
  {
    slug: "solace",
    name: "Solace",
    tagline: "A softer way to end the day.",
    category: "Product",
    discipline: "Mobile app & brand",
    sector: "Health & wellbeing",
    location: "London, UK",
    year: "2025",
    timeline: "16 weeks",
    services: ["Brand identity", "Mobile app design", "Motion system", "React Native build"],
    summary:
      "A sleep companion that does less on purpose: one evening ritual, no streaks, no feeds, nothing to win.",
    challenge:
      "The sleep category is crowded with apps that keep people on their phones. Solace needed an identity and a product that felt like putting the phone down.",
    approach:
      "We built the brand from dusk colours and a single breathing circle. The interface dims as the session progresses, type grows, choices disappear. Motion is tied to breath, never to notifications.",
    outcome:
      "Solace launched with an editorial feature on both app stores and retains members at a rate well above category benchmarks, without a single push-notification campaign.",
    metrics: [
      { value: "4.9", label: "App Store rating" },
      { value: "68%", label: "90-day retention" },
      { value: "11 min", label: "Average evening session" },
    ],
    quote: {
      text: "They kept removing things until what was left felt like rest.",
      author: "Co-founder",
      role: "Solace",
    },
    theme: { bg: "#cfc6f2", fg: "#1c1637", accent: "#ff8a65", soft: "#e4defa", font: "sans", dark: false },
    palette: [
      { name: "Dusk", hex: "#CFC6F2" },
      { name: "Haze", hex: "#E4DEFA" },
      { name: "Last light", hex: "#FF8A65" },
      { name: "Midnight", hex: "#1C1637" },
    ],
    typeface: { display: "Geist", text: "Geist" },
  },
  {
    slug: "meridian",
    name: "Meridian Air",
    tagline: "The long way, made short.",
    category: "Web",
    discipline: "Website & booking flow",
    sector: "Private aviation",
    location: "Geneva, CH",
    year: "2025",
    timeline: "18 weeks",
    services: ["UX strategy", "Web design", "Booking engine UI", "Front-end engineering"],
    summary:
      "A booking experience for a boutique long-haul carrier where choosing a suite feels as considered as the flight itself.",
    challenge:
      "Meridian flies eleven routes with all-suite cabins, but its booking flow was a white-label engine identical to low-cost carriers. The premium began only at the gate.",
    approach:
      "We redrew the journey as a single continuous page: route, date, suite, then details. A custom seat map, live fare calendar and a sky that shifts with the departure time carry the brand through every step.",
    outcome:
      "Direct bookings overtook agency bookings for the first time, and the flow completes in under half the steps of the engine it replaced.",
    metrics: [
      { value: "+58%", label: "Direct bookings" },
      { value: "4 steps", label: "From search to seat" },
      { value: "−36%", label: "Booking abandonment" },
    ],
    quote: {
      text: "The flight now begins the moment you open the site, which is exactly where we wanted it to begin.",
      author: "Chief Commercial Officer",
      role: "Meridian Air",
    },
    theme: { bg: "#0c1d3f", fg: "#fbefe2", accent: "#ff7a45", soft: "#14295a", font: "wide", dark: true },
    palette: [
      { name: "Stratosphere", hex: "#0C1D3F" },
      { name: "Altitude", hex: "#1D3A73" },
      { name: "Horizon", hex: "#FF7A45" },
      { name: "Contrail", hex: "#FBEFE2" },
    ],
    typeface: { display: "Syne", text: "Geist" },
  },
  {
    slug: "kinetic",
    name: "Nord Kinetic",
    tagline: "The city, at full charge.",
    category: "Brand",
    discipline: "Brand identity & launch site",
    sector: "Electric mobility",
    location: "Stockholm, SE",
    year: "2024",
    timeline: "11 weeks",
    services: ["Brand strategy", "Visual identity", "Launch website", "Configurator"],
    summary:
      "A loud, legible identity for an e-bike maker entering a market full of polite grey competitors.",
    challenge:
      "Nord Kinetic builds fast, beautifully engineered commuter bikes. Its brand looked like every other mobility start-up: thin sans-serif, pale gradients, forgettable.",
    approach:
      "One colour you can see from across an intersection, one heavy wordmark and a motion language taken from acceleration curves. The launch site pairs a real-time configurator with full-bleed type that moves at the speed you scroll.",
    outcome:
      "The first production run sold out on pre-order in eleven days. The identity now runs across frames, packaging, retail and the rider app.",
    metrics: [
      { value: "11 days", label: "To sell out first run" },
      { value: "3.8×", label: "Pre-order target" },
      { value: "27%", label: "Configurator-to-order rate" },
    ],
    quote: {
      text: "We asked to be impossible to ignore. On launch day our servers confirmed it.",
      author: "Founder & CEO",
      role: "Nord Kinetic",
    },
    theme: { bg: "#d9ff45", fg: "#0c0d0a", accent: "#0c0d0a", soft: "#ecffa0", font: "wide", dark: false },
    palette: [
      { name: "Voltage", hex: "#D9FF45" },
      { name: "Spark", hex: "#ECFFA0" },
      { name: "Tarmac", hex: "#0C0D0A" },
      { name: "Chalk", hex: "#F4F4EE" },
    ],
    typeface: { display: "Syne", text: "Geist" },
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const categories: ("All" | ProjectCategory)[] = ["All", "Web", "Product", "Commerce", "Brand"];
