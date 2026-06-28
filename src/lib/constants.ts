export const SITE = {
  name: "Conquest Construction",
  shortName: "Conquest",
  tagline: "We Don't Just Build — We Conquer.",
  subline: "A–Z construction. One crew. Zero limits.",
  motto: "Make readys, new builds, reno, landscaping, HVAC, plumbing — one call handles it all.",
  phone: "832-817-0320",
  phoneHref: "tel:+18328170320",
  email: "s.m.y.delta@gmail.com",
  emailHref: "mailto:s.m.y.delta@gmail.com",
  location: "Houston, Texas & Greater Metro",
  description:
    "Full-service construction company — make readys, new builds, renovations, landscaping, HVAC, plumbing, and everything in between.",
} as const;

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Scope", href: "#scope" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const MARQUEE_ITEMS = [
  "Make Readys",
  "New Construction",
  "Renovations",
  "Landscaping",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Drywall",
  "Roofing",
  "Flooring",
  "Painting",
  "Commercial Buildouts",
  "Multi-Family",
  "Emergency Repairs",
  "Turn-Key Projects",
] as const;

export const SERVICES = [
  {
    id: "make-ready",
    title: "Make Readys",
    hook: "Flip it. Ship it. Done.",
    desc: "Full turn-key make readys for landlords, property managers, and investors. We take vacant or trashed units and deliver rent-ready spaces on aggressive timelines.",
    image: "/images/gallery/interior.jpg",
    color: "#f59e0b",
    details: [
      "Full unit turns & punch list completion",
      "Paint, flooring, fixtures, appliances",
      "Kitchen & bathroom refreshes",
      "Multi-unit portfolio make readys",
      "Move-in ready inspections passed",
    ],
  },
  {
    id: "new-build",
    title: "New Builds",
    hook: "Ground up. No shortcuts.",
    desc: "Residential and commercial new construction from site prep and foundation to framing, MEP rough-in, finishes, and final certificate of occupancy.",
    image: "/images/gallery/build.jpg",
    color: "#ef4444",
    details: [
      "Custom homes & spec builds",
      "Commercial ground-up construction",
      "Foundation, framing & structural",
      "Full MEP coordination in-house",
      "Final walkthrough & closeout docs",
    ],
  },
  {
    id: "renovation",
    title: "Renovations",
    hook: "Transform everything.",
    desc: "Kitchens, bathrooms, whole-home gut rehabs, and commercial tenant improvements. We rebuild spaces that look brand new and function better than before.",
    image: "/images/gallery/reno.jpg",
    color: "#a855f7",
    details: [
      "Kitchen & bath remodels",
      "Full gut rehabs",
      "Open floor plan conversions",
      "Historic & structural updates",
      "Design-build support",
    ],
  },
  {
    id: "landscaping",
    title: "Landscaping",
    hook: "Curb appeal on steroids.",
    desc: "Complete outdoor transformation — grading, hardscape, irrigation, planting, outdoor kitchens, fencing, and drainage solutions.",
    image: "/images/gallery/landscape.jpg",
    color: "#22c55e",
    details: [
      "Hardscape & pavers",
      "Irrigation & drainage",
      "Sod, beds & tree work",
      "Outdoor living spaces",
      "Commercial site landscaping",
    ],
  },
  {
    id: "hvac",
    title: "HVAC",
    hook: "Climate controlled chaos.",
    desc: "Complete heating and cooling — new system installs, changeouts, ductwork, mini-splits, commercial RTUs, and emergency no-AC/no-heat calls.",
    image: "/images/gallery/hvac.jpg",
    color: "#06b6d4",
    details: [
      "Central AC & furnace install",
      "Ductless mini-split systems",
      "Duct repair & replacement",
      "Commercial HVAC",
      "Seasonal maintenance",
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing",
    hook: "Pipes? Handled.",
    desc: "Rough-in to finish plumbing for new builds and renovations. Repipes, sewer lines, water heaters, fixtures, and leak emergencies.",
    image: "/images/gallery/plumbing.jpg",
    color: "#3b82f6",
    details: [
      "Whole-home repipes",
      "Water heater install & repair",
      "Sewer & drain line work",
      "Fixture & appliance hookups",
      "Slab leak detection & repair",
    ],
  },
  {
    id: "commercial",
    title: "Commercial",
    hook: "Big jobs. Big energy.",
    desc: "Office buildouts, retail fit-outs, restaurants, warehouses, and multi-tenant properties. We minimize downtime and keep your business moving.",
    image: "/images/gallery/commercial.jpg",
    color: "#f97316",
    details: [
      "Tenant improvements (TI)",
      "Retail & restaurant buildouts",
      "Office & medical suites",
      "Warehouse & industrial",
      "Code compliance & permits",
    ],
  },
  {
    id: "everything",
    title: "Everything Else",
    hook: "If you can dream it…",
    desc: "The trades other contractors subcontract out — we keep in-house. One call, one crew, one point of contact for your entire project.",
    image: "/images/gallery/hero.jpg",
    color: "#eab308",
    details: [
      "Electrical rough & finish",
      "Drywall, texture & paint",
      "Roofing & siding",
      "Concrete & masonry",
      "Fencing, gates & decks",
    ],
  },
] as const;

export const FULL_SCOPE = [
  "Make Readys", "New Construction", "Renovations", "Additions",
  "Kitchen Remodels", "Bathroom Remodels", "Full Gut Rehabs",
  "Commercial Buildouts", "Tenant Improvements", "Multi-Family Turns",
  "Landscaping", "Hardscape & Pavers", "Irrigation", "Drainage",
  "HVAC Install & Repair", "Plumbing Rough & Finish", "Electrical",
  "Drywall & Texture", "Interior & Exterior Paint", "Flooring",
  "Tile & Stone", "Roofing", "Siding", "Windows & Doors",
  "Concrete & Flatwork", "Fencing & Gates", "Decks & Patios",
  "Demolition", "Framing", "Insulation", "Cabinet Install",
  "Countertops", "Appliance Hookups", "Pressure Washing",
  "Punch Lists", "Emergency Repairs", "Property Maintenance",
  "Code Violation Remediation", "Permit Coordination", "Final Inspections",
] as const;

export const WHY_US = [
  {
    title: "One Crew, Every Trade",
    desc: "No subcontractor circus. Plumbing, HVAC, build, landscape — coordinated under one roof so nothing falls through the cracks.",
    icon: "layers",
  },
  {
    title: "Speed Without Slop",
    desc: "Make readys in days, not weeks. We move fast because we're built for volume — but we don't cut corners on quality.",
    icon: "zap",
  },
  {
    title: "Straight Talk Pricing",
    desc: "Walkthrough, scope, number. You'll know what you're paying before we swing a hammer. Change orders are documented, never sneaky.",
    icon: "dollar",
  },
  {
    title: "Investor & PM Friendly",
    desc: "We speak landlord. Portfolio turns, cap-ex projects, insurance repairs — we know the urgency and the budget constraints.",
    icon: "building",
  },
  {
    title: "Residential & Commercial",
    desc: "Same crew, same standards whether it's a single-family reno or a 20-unit make-ready blitz.",
    icon: "home",
  },
  {
    title: "Available When It Matters",
    desc: "Emergency calls, tight deadlines, weekend work when the job demands it. We hustle.",
    icon: "clock",
  },
] as const;

export const INDUSTRIES = [
  { name: "Homeowners", desc: "Renovations, repairs, and dream projects" },
  { name: "Landlords & Investors", desc: "Make readys, turns, and portfolio maintenance" },
  { name: "Property Managers", desc: "Multi-unit turns and ongoing maintenance" },
  { name: "Commercial Owners", desc: "Buildouts, TI, and facility upgrades" },
  { name: "Realtors & Flippers", desc: "Fast pre-list repairs and full rehabs" },
  { name: "HOAs & Communities", desc: "Common area and exterior improvements" },
] as const;

export const STATS = [
  { value: 40, suffix: "+", label: "Trades Covered" },
  { value: 1, suffix: "", label: "Crew For It All" },
  { value: 100, suffix: "%", label: "Turn-Key Capable" },
  { value: 24, suffix: "/7", label: "Emergency Ready" },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "You Call",
    text: "Tell us the vision — make ready, new build, full reno. Photos help. We want the whole picture so nothing gets missed.",
  },
  {
    step: "02",
    title: "We Scope It",
    text: "On-site walkthrough, line-item estimate, clear timeline. No vague allowances, no mystery fees.",
  },
  {
    step: "03",
    title: "We Execute",
    text: "Our crew mobilizes. All trades coordinated in-house — plumbing, HVAC, build, finish, landscape.",
  },
  {
    step: "04",
    title: "You Win",
    text: "Final walkthrough, punch list closed, keys handed over. Ready for tenants, buyers, or move-in day.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote: "Had 6 units that needed full turns in under two weeks. Conquest showed up, scoped it same day, and delivered every unit rent-ready. No chasing subs.",
    author: "Property Manager",
    role: "Multi-Family Portfolio, Houston",
    rating: 5,
  },
  {
    quote: "We use them for everything — HVAC, plumbing, full kitchen rehabs. One phone call instead of five contractors. That's the whole reason we stick with them.",
    author: "Real Estate Investor",
    role: "Fix & Flip, Greater Houston",
    rating: 5,
  },
  {
    quote: "Commercial buildout done on schedule, passed inspection first try. They handled permits, MEP, finishes — we just opened the doors.",
    author: "Business Owner",
    role: "Retail Buildout",
    rating: 5,
  },
] as const;

export const FAQS = [
  {
    q: "Do you really handle everything A–Z?",
    a: "Yes. Make readys, new builds, renovations, landscaping, HVAC, plumbing, electrical, drywall, paint, flooring, roofing, concrete, fencing — if it's construction-related, we either do it in-house or manage it as part of your single project scope.",
  },
  {
    q: "What areas do you serve?",
    a: "Greater Houston and surrounding metro — including Katy, Sugar Land, Pearland, The Woodlands, Cypress, Spring, Humble, Pasadena, and surrounding communities. Call us to confirm your location.",
  },
  {
    q: "How fast can you turn a make-ready unit?",
    a: "Timeline depends on scope — a light punch-and-paint can be days; a full gut rehab takes longer. We give you a real deadline upfront and hit it. Portfolio owners love us for volume turns.",
  },
  {
    q: "Do you work with property managers and investors?",
    a: "Absolutely — they're a huge part of what we do. We understand cap-ex budgets, rent-ready standards, and the urgency of vacant units sitting offline.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We carry full general liability and workers' comp. We'll provide certificates for property managers and commercial clients on request.",
  },
  {
    q: "Can you handle emergency repairs?",
    a: "Yes — burst pipes, no AC in Texas heat, storm damage, sewage backups. Call 832-817-0320 and we'll respond as fast as we can.",
  },
  {
    q: "How do I get a quote?",
    a: "Call, email s.m.y.delta@gmail.com, or fill out the contact form. We'll schedule a walkthrough and send a clear written estimate.",
  },
  {
    q: "Do you pull permits?",
    a: "Yes. For work that requires permits — structural, MEP, roofing, etc. — we handle the permit process and coordinate inspections.",
  },
] as const;

export const SERVICE_AREAS = [
  "Houston", "Katy", "Sugar Land", "Pearland", "The Woodlands",
  "Cypress", "Spring", "Humble", "Pasadena", "Baytown",
  "League City", "Missouri City", "Stafford", "Richmond", "Conroe",
] as const;

export const GALLERY = [
  { src: "/images/gallery/hero.jpg", alt: "Construction site at sunset", tag: "New Build" },
  { src: "/images/gallery/build.jpg", alt: "Framing and structure", tag: "Structure" },
  { src: "/images/gallery/reno.jpg", alt: "Modern renovation", tag: "Renovation" },
  { src: "/images/gallery/interior.jpg", alt: "Finished interior", tag: "Make Ready" },
  { src: "/images/gallery/commercial.jpg", alt: "Commercial building", tag: "Commercial" },
  { src: "/images/gallery/landscape.jpg", alt: "Landscaping", tag: "Landscape" },
  { src: "/images/gallery/hvac.jpg", alt: "HVAC work", tag: "HVAC" },
  { src: "/images/gallery/plumbing.jpg", alt: "Plumbing install", tag: "Plumbing" },
] as const;

export const COMPARE = {
  them: [
    "5+ different contractors to coordinate",
    "Vague estimates with hidden costs",
    "Weeks waiting on subs to show up",
    "One trade done, another starts over",
    "You manage the chaos",
  ],
  us: [
    "One crew, one call, one point of contact",
    "Line-item scope before work starts",
    "In-house trades = faster mobilization",
    "Full project managed start to finish",
    "We manage it — you get results",
  ],
} as const;
