/** Studio content shared across pages: contact channels, services, process, engagement models, FAQ. */

export const CONTACT = {
  email: "hello@valcrestdigital.com",
  phoneDisplay: "01955719705",
  phoneFormatted: "+880 1853-262540",
  phoneHref: "tel:+8801955719705",
  whatsappHref:
    "https://wa.me/8801955719705?text=Hi%20Valcrest%20Digital%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  instagramHandle: "@valcrestdigital",
  instagramHref: "https://www.instagram.com/valcrestdigital/",
} as const;

export const services = [
  {
    id: "flagship-web",
    num: "01",
    short: "Web design",
    title: "Digital flagships & web design",
    subtitle: "Custom-crafted websites that raise a brand's standing and hold attention.",
    desc: "We design flagship websites from the ground up. No off-the-shelf templates: intentional layouts, responsive grids and editorial typography that make quality visible before a single word is read.",
    deliverables: [
      "Art direction and UX / UI architecture",
      "Design system and token libraries",
      "High-fidelity interactive prototypes",
      "Content strategy and editorial typography",
      "WCAG 2.1 AA accessibility across browsers",
    ],
    tech: ["Figma", "React 19", "Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "workflow-automation",
    num: "02",
    short: "n8n & AI automation",
    title: "AI & workflow automation (n8n / Make)",
    subtitle: "Connect your tools, automate repetitive work and reply to leads in seconds.",
    desc: "We architect reliable automation pipelines using n8n, Make, Zapier and custom APIs. From WhatsApp & Messenger AI sales assistants to automated invoicing, CRM syncing and order alerts, your business runs smoothly around the clock.",
    deliverables: [
      "Self-hosted n8n workflow architecture & maintenance",
      "AI chatbots & lead qualification on WhatsApp / web",
      "Automated CRM, Google Sheets, Slack & invoice sync",
      "Custom REST / GraphQL webhooks & API bridges",
      "Error monitoring, retries and detailed documentation",
    ],
    tech: ["n8n", "Make", "Zapier", "OpenAI / Gemini", "Webhooks"],
  },
  {
    id: "ghl-crm",
    num: "03",
    short: "GoHighLevel (GHL)",
    title: "GoHighLevel (GHL) & sales funnels",
    subtitle: "All-in-one CRM pipelines, automated follow-ups and conversion funnels.",
    desc: "We build complete GoHighLevel ecosystems for agencies and growing businesses—turning missed leads into booked calls through automated SMS, WhatsApp, email sequences and high-converting funnel pages.",
    deliverables: [
      "Full GHL sub-account, pipeline & snapshot setup",
      "High-converting landing pages & multi-step funnels",
      "Automated WhatsApp, SMS & email nurture sequences",
      "Calendar booking, missed-call text-back & review loops",
      "Custom GHL API & n8n cross-platform integrations",
    ],
    tech: ["GoHighLevel", "Funnels", "CRM Pipelines", "Workflows", "Twilio / WhatsApp"],
  },
  {
    id: "headless-commerce",
    num: "04",
    short: "Shopify & commerce",
    title: "Shopify & headless e-commerce",
    subtitle: "Fast storefronts, custom cart flows and frictionless local & global checkout.",
    desc: "From custom Shopify Liquid themes to blazing headless storefronts on Shopify Plus and WooCommerce, we engineer online stores built for higher average order values and effortless mobile buying.",
    deliverables: [
      "Custom Shopify & headless Storefront API builds",
      "Slide-in carts, upsells and conversion optimisation",
      "Local & global gateways (bKash, SSLCommerz, Stripe)",
      "Sanity or Contentful product storytelling",
      "Pixel tracking, CAPI and analytics instrumentation",
    ],
    tech: ["Shopify", "Shopify Plus", "Storefront API", "Sanity", "Next.js"],
  },
  {
    id: "cms-frameworks",
    num: "05",
    short: "WordPress & frameworks",
    title: "WordPress, Laravel & modern frameworks",
    subtitle: "Scalable platforms on WordPress, WooCommerce, Laravel, Next.js and Webflow.",
    desc: "Whether you need a custom WordPress & WooCommerce build your team can edit in minutes, or a robust Laravel / React web application, we choose the right stack for speed, security and long-term growth.",
    deliverables: [
      "Bespoke WordPress themes & WooCommerce stores",
      "Full-stack Laravel, Node.js & Next.js applications",
      "Webflow & headless CMS marketing websites",
      "Technical SEO, schema markup & Core Web Vitals tuning",
      "Clean, documented codebases with easy handoff",
    ],
    tech: ["WordPress", "WooCommerce", "Laravel", "Next.js", "Webflow"],
  },
  {
    id: "webgl-motion",
    num: "06",
    short: "Motion & WebGL",
    title: "WebGL, 3D & creative engineering",
    subtitle: "Interactive 3D, shader work and motion that stays fluid on every device.",
    desc: "Product configurators, custom GLSL shaders and micro-interactions that run at a steady sixty frames. We budget every draw call so complex motion still feels light on a phone.",
    deliverables: [
      "3D product configurators and spatial canvases",
      "Custom GLSL shaders and fluid simulation",
      "Scroll-driven animation and kinetic typography",
      "Rendering tuned for battery life",
      "Micro-interactions and tactile feedback",
    ],
    tech: ["Three.js", "GLSL", "GSAP", "WebGL / WebGPU", "Canvas API"],
  },
  {
    id: "brand-identity",
    num: "07",
    short: "Brand systems",
    title: "Brand strategy & visual systems",
    subtitle: "Identities, type and design languages built for screens first.",
    desc: "A visual identity is the anchor of everything else. We build systems that hold together across interfaces, social campaigns and pitch decks, and that a team can actually keep using.",
    deliverables: [
      "Positioning and core messaging",
      "Logomark and typographic hierarchy",
      "Colour palette with tested contrast",
      "Motion principles and interaction guidelines",
      "Asset packs and a living style guide",
    ],
    tech: ["Design tokens", "Brand books", "Type pairing", "Motion specs", "Illustrator"],
  },
];

export const processSteps = [
  {
    step: "01",
    phase: "Discovery & blueprint",
    timeline: "Week 1–2",
    desc: "We learn the business, the audience and the constraints, then map the architecture and define design tokens before any high-fidelity work begins.",
  },
  {
    step: "02",
    phase: "Direction & prototype",
    timeline: "Week 2–4",
    desc: "Typographic directions, layout and motion are explored in the open. You receive clickable prototypes that behave the way the finished product will.",
  },
  {
    step: "03",
    phase: "Production & code",
    timeline: "Week 4–7",
    desc: "Senior engineers write clean, modular React and TypeScript. Canvases, integrations and CMS fields are wired together and reviewed weekly.",
  },
  {
    step: "04",
    phase: "Audit & launch",
    timeline: "Week 7–8",
    desc: "Performance audits targeting 95+ Lighthouse scores, zero-downtime deployment, SEO schema and post-launch monitoring.",
  },
];

export const engagementModels = [
  {
    name: "Flagship Sprint",
    timeline: "4–8 weeks",
    tagline: "End-to-end bespoke build",
    desc: "For companies that need a complete flagship site, a headless store or a major product launch.",
    features: [
      "Complete UX / UI design",
      "Front-end engineering in React and Next.js",
      "Motion and WebGL enhancements",
      "CMS integration and SEO architecture",
      "30 days of post-launch support",
    ],
  },
  {
    name: "Studio Retainer",
    timeline: "Quarterly",
    tagline: "Continuous growth and feature sprints",
    desc: "A dedicated senior team inside your workflow for ongoing releases, experiments and design-system care.",
    features: [
      "Guaranteed monthly production hours",
      "Direct access to senior engineers",
      "Continuous testing and conversion work",
      "New landing pages and campaign assets",
      "Priority turnarounds",
    ],
  },
  {
    name: "Design Sprint & Audit",
    timeline: "1–2 weeks",
    tagline: "Rapid strategic alignment",
    desc: "A focused intensive to diagnose UX bottlenecks, refresh direction or prototype one high-impact feature.",
    features: [
      "Heuristic UX / UI audit and report",
      "Interactive prototype of key flows",
      "Feasibility and architecture advice",
      "Executive presentation deck",
      "Credited toward a full build",
    ],
  },
];

export const techStack = [
  "n8n Automation",
  "GoHighLevel (GHL)",
  "Shopify Plus",
  "WordPress & WooCommerce",
  "React 19",
  "Next.js 15",
  "Laravel",
  "TypeScript",
  "Three.js / WebGL",
  "GSAP",
  "Make & Zapier",
  "Tailwind CSS",
];

export const faqs = [
  {
    question: "What makes your approach different?",
    answer:
      "We pair creative direction with front-end engineering in one team. Every site is drawn from scratch, with its own typography, grid and motion, and built to load fast.",
  },
  {
    question: "Which technologies do you build with?",
    answer:
      "React 19, Next.js, Vite, Tailwind CSS, TypeScript, WebGL and Three.js, with headless platforms such as Shopify or Sanity. You receive a clean, documented codebase.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A bespoke website or brand engagement typically runs four to eight weeks, depending on scope, motion requirements and page volume.",
  },
  {
    question: "Do you offer maintenance after launch?",
    answer:
      "Yes. Studio retainers cover feature work, conversion optimisation and design-system updates on a continuing basis.",
  },
  {
    question: "Can we start with a prototype or an audit?",
    answer:
      "Absolutely. Many engagements begin with a one-week design sprint or UX audit that maps the vision before full production.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a brief through the contact page or book an intro call. We review your goals and return a full proposal within 48 hours.",
  },
];

export const offices = [
  {
    city: "New York",
    area: "Soho flagship",
    address: ["524 Broadway, 8th Floor", "New York, NY 10012"],
    zone: "America/New_York",
  },
  {
    city: "London",
    area: "Shoreditch lab",
    address: ["28 Shoreditch High St", "London E1 6JJ"],
    zone: "Europe/London",
  },
  {
    city: "Tokyo",
    area: "Shibuya node",
    address: ["1-12-14 Jinnan, Shibuya", "Tokyo 150-0041"],
    zone: "Asia/Tokyo",
  },
];
