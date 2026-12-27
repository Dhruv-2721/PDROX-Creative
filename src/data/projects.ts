export type ProjectCategory =
  | 'All'
  | 'Branding'
  | 'Campaigns'
  | 'Packaging'
  | 'Digital';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  shortDescription: string;
  conceptLabel: string;
  overview: string;
  logoConcept: string;
  typography: {
    display: string;
    body: string;
    note: string;
  };
  palette: { hex: string; name: string }[];
  deliverables: string[];
  mockups: string[];
  advertisingNote: string;
  spanClass: string;
  aspectClass: string;
}

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'Branding',
  'Campaigns',
  'Packaging',
  'Digital',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurelia',
    number: '01',
    title: 'AURELIA',
    subtitle: 'Luxury Perfume Brand Identity',
    category: 'Branding',
    year: 'Concept 2026',
    shortDescription:
      'Architectural smoked-glass flacons, brushed gold geometry, and an understated editorial fragrance identity sculpted in light and shadow.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'AURELIA explores quiet opulence for a contemporary haute parfumerie house. Every detail balances the weight of dark volcanic stone against razor-thin champagne-gold accents, creating a visual world that feels intimate, enduring, and tactile.',
    logoConcept:
      'A tall serif wordmark paired with a minimalist hairline crest inspired by faceted perfume stoppers and golden-ratio bottle architecture.',
    typography: {
      display: 'Cormorant Garamond',
      body: 'Inter Light',
      note: 'Generous tracking on uppercase titles evokes archival apothecary labels with modern restraint.',
    },
    palette: [
      { hex: '#0B0B0B', name: 'Obsidian' },
      { hex: '#1B1A18', name: 'Smoked Slate' },
      { hex: '#D4AF37', name: 'Antique Gold' },
      { hex: '#E8D5A3', name: 'Champagne' },
    ],
    deliverables: [
      'Wordmark & Crest System',
      'Flacon & Cap Packaging Direction',
      'Rigid Foil Gift Box Architecture',
      'Editorial Still-Life Art Direction',
      'Brand Guidelines Book',
    ],
    mockups: ['100 ml Smoked Glass Flacon', 'Matte Foil Presentation Box', 'Boutique Scent Blotter Suite'],
    advertisingNote:
      'Print and digital keynote frames spotlight dramatic chiaroscuro rim light tracing a single glass bevel against silent obsidian negative space.',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'brew-theory',
    number: '02',
    title: 'BREW THEORY',
    subtitle: 'Premium Cafe Branding',
    category: 'Packaging',
    year: 'Concept 2026',
    shortDescription:
      'Warm matte ceramics, honed dark slate textures, and brass-foil roast bags crafted for a modern specialty coffee ritual.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'BREW THEORY reimagines specialty coffee culture through the lens of architectural minimalism. Rather than rustic craft clichés, the identity leans into dark honed stone, warm brass highlights, and disciplined origin labeling.',
    logoConcept:
      'A geometric monogram fusing an espresso vessel profile with precision brewing measurement ticks, stamped in subtle antique gold foil.',
    typography: {
      display: 'Barlow Condensed',
      body: 'JetBrains Mono',
      note: 'Tabular numeric precision brings laboratory clarity to roast dates, altitude, and tasting profiles.',
    },
    palette: [
      { hex: '#101010', name: 'Espresso Black' },
      { hex: '#26211B', name: 'Roasted Umber' },
      { hex: '#B88A36', name: 'Brushed Brass' },
      { hex: '#F5F2EA', name: 'Crema Ivory' },
    ],
    deliverables: [
      'Brand Strategy & Naming Direction',
      'Monogram & Packaging Grid',
      'Single-Origin Roast Bags',
      'Ceramic Cup & Menu System',
      'Cafe Signage & Atmosphere Guide',
    ],
    mockups: ['250g Matte Roast Pouch', 'Black Ceramic Espresso Vessel', 'Monospace Tasting Menu Card'],
    advertisingNote:
      'Morning chiaroscuro photography captures fine steam cutting through warm gold shafts of light across dark stone counters.',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3] lg:aspect-[5/6]',
  },
  {
    id: 'aster-estates',
    number: '03',
    title: 'ASTER ESTATES',
    subtitle: 'Luxury Real Estate Campaign',
    category: 'Campaigns',
    year: 'Concept 2026',
    shortDescription:
      'Twilight architectural storytelling uniting brutalist concrete serenity, bronze glazing, and calm reflection pools.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'ASTER ESTATES is a speculative campaign for private architectural residences. The visual system speaks like a collectible monograph—allowing expansive negative space and twilight warmth to convey permanence and calm.',
    logoConcept:
      'An interlocking structural line emblem referencing cantilevered rooflines and courtyard water reflections.',
    typography: {
      display: 'Cormorant Garamond',
      body: 'Inter',
      note: 'Classic editorial proportion creates quiet distinction in private-client brochures and digital lookbooks.',
    },
    palette: [
      { hex: '#080808', name: 'Night Concrete' },
      { hex: '#1E1D1A', name: 'Warm Bronze' },
      { hex: '#E8D5A3', name: 'Amber Glass' },
      { hex: '#99958C', name: 'Limestone' },
    ],
    deliverables: [
      'Campaign Identity & Key Visuals',
      'Private Residence Monograph',
      'Twilight Photography Direction',
      'Outdoor Hoarding & Print Ads',
      'Interactive Property Showcase Concept',
    ],
    mockups: ['Hardcover Residence Brochure', 'Large-Format Twilight Billboard', 'Private Invitation Folio'],
    advertisingNote:
      'Campaign headlines remain razor brief against calm horizon lines, letting illuminated architectural symmetry carry the emotional pull.',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3] lg:aspect-[5/6]',
  },
  {
    id: 'velocity',
    number: '04',
    title: 'VELOCITY',
    subtitle: 'Sneaker Advertising Campaign',
    category: 'Campaigns',
    year: 'Concept 2026',
    shortDescription:
      'High-contrast product levitation, sculpted matte knit forms, and sharp gold rim highlights engineered for kinetic impact.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'VELOCITY imagines a flagship drop campaign for a performance-luxury silhouette. Stripping out cluttered street noise, every composition freezes motion inside a silent dark studio—where tension and metallic gold accents define speed.',
    logoConcept:
      'A sleek forward-leaning geometric chevron mark built for heel embossing, campaign watermarks, and motion stings.',
    typography: {
      display: 'Barlow Condensed',
      body: 'Inter Medium',
      note: 'Towering condensed headlines echo athletic track graphics elevated with luxury editorial spacing.',
    },
    palette: [
      { hex: '#090909', name: 'Carbon Matte' },
      { hex: '#181818', name: 'Basalt' },
      { hex: '#D4AF37', name: 'Aero Gold' },
      { hex: '#F5F2EA', name: 'Chalk White' },
    ],
    deliverables: [
      'Launch Campaign Art Direction',
      'Hero Levitation Key Visuals',
      'OOH Poster & Transit Series',
      'Social Teaser Story Frames',
      'Collector Shoebox Concept',
    ],
    mockups: ['3-Poster Subway Triptych', 'Matte Slide-Drawer Drop Box', '9:16 Launch Countdown Stills'],
    advertisingNote:
      'Single-source golden edge lighting traces the knit texture and sole curvature against wet dark stone for unmistakable hero presence.',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'pureva',
    number: '05',
    title: 'PUREVA',
    subtitle: 'Skincare Brand Identity',
    category: 'Packaging',
    year: 'Concept 2026',
    shortDescription:
      'Frosted obsidian glass droppers, matte brushed-gold collars, and quiet botanical shadows shaped for modern skincare rituals.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'PUREVA frames clinical botanical care as sculptural home objects. The packaging balances tactile matte-black glass against soft limestone plinths and organic window-light shadows, feeling calm, pure, and elevated.',
    logoConcept:
      'Clean open-spaced neo-classical lettering anchored by a minimal circular vessel mark symbolizing balance and formulation purity.',
    typography: {
      display: 'Cormorant Garamond',
      body: 'Inter',
      note: 'Uncluttered ingredient hierarchy reinforces transparency and serene daily usability.',
    },
    palette: [
      { hex: '#111111', name: 'Charcoal Plaster' },
      { hex: '#2A251E', name: 'Deep Amber' },
      { hex: '#D4AF37', name: 'Satin Gold' },
      { hex: '#F5F2EA', name: 'Raw Linen' },
    ],
    deliverables: [
      'Visual Identity & Packaging System',
      'Dropper & Jar Label Architecture',
      'Botanical Campaign Photography',
      'Unboxing Paper Tray Concept',
      'E-commerce Art Direction',
    ],
    mockups: ['30 ml Serum Dropper Duo', 'Embossed Outer Carton', 'Bathroom Ritual Counter Display'],
    advertisingNote:
      'Soft diffused botanical leaf shadows turn stark black glass vessels into poetic living compositions.',
    spanClass: 'lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'nexbyte',
    number: '06',
    title: 'NEXBYTE',
    subtitle: 'Technology Product Launch',
    category: 'Digital',
    year: 'Concept 2026',
    shortDescription:
      'Anodized titanium craft, champagne-gold chamfered reflections, and keynote launch design for next-generation personal hardware.',
    conceptLabel: 'Fictional Concept Study — Not a Real Client Project',
    overview:
      'NEXBYTE turns complex spatial computing hardware into calm, desirable industrial art. The launch system replaces cliché neon-blue tech visuals with precision black metal, smoked sapphire glass, and warm gold bevel highlights.',
    logoConcept:
      'A crisp chamfered hexagonal core referencing precision CNC milling and optical refraction.',
    typography: {
      display: 'Barlow Condensed',
      body: 'JetBrains Mono',
      note: 'Bold keynote headlines paired with exact technical specification captions deliver immediate authority.',
    },
    palette: [
      { hex: '#080808', name: 'Anodized Black' },
      { hex: '#1C1D20', name: 'Titanium Gray' },
      { hex: '#E8D5A3', name: 'Chamfer Gold' },
      { hex: '#F5F2EA', name: 'Keynote White' },
    ],
    deliverables: [
      'Hardware Launch Identity',
      '3D Product Reveal Keyframes',
      'Keynote Presentation System',
      'Flagship Launch Microsite UI',
      'Press Kit & Technical Sheets',
    ],
    mockups: ['Keynote Hero Slide Frame', 'Product Detail Microsite', 'Minimal Spec Packaging Sleeve'],
    advertisingNote:
      'Minimal macro crops let a single machined champagne-gold edge introduce the product before the full silhouette appears.',
    spanClass: 'lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
];
