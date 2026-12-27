export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Brand Identity & Logo Design',
    description:
      'Distinctive visual identities, custom monograms, color architecture, typography pairing, and cohesive brand books built to endure.',
    tags: ['Strategy', 'Logo Systems', 'Guidelines'],
  },
  {
    number: '02',
    title: 'Social Media Creatives',
    description:
      'Editorial feed architecture, launch carousels, and refined story systems designed to capture attention without visual noise.',
    tags: ['Feed Design', 'Carousels', 'Launch Kits'],
  },
  {
    number: '03',
    title: 'Advertising Posters',
    description:
      'Gallery-grade print, campaign, and out-of-home posters combining bold display typography with sculpted focal visuals.',
    tags: ['Print', 'OOH', 'Campaign Art'],
  },
  {
    number: '04',
    title: 'Product Packaging',
    description:
      'Tactile structural concepts, foil and material finishing direction, and crisp label hierarchy that turn goods into collectibles.',
    tags: ['Structural', 'Finishing', 'Mockups'],
  },
  {
    number: '05',
    title: 'Marketing Campaigns',
    description:
      'Cohesive multi-channel visual worlds and hero campaign concepts uniting print, digital, and motion storytelling.',
    tags: ['Key Visuals', 'Direction', 'Rollout'],
  },
  {
    number: '06',
    title: 'UI/UX & Website Design',
    description:
      'Immersive editorial websites, responsive interfaces, and crisp design systems shaped around smooth interaction and clarity.',
    tags: ['Web Design', 'UI Systems', 'Motion'],
  },
  {
    number: '07',
    title: 'Presentation Design',
    description:
      'Sharp investor decks, keynote stories, and pitch narratives designed to organize ambitious ideas and command attention.',
    tags: ['Pitch Decks', 'Keynotes', 'Templates'],
  },
  {
    number: '08',
    title: 'Creative Direction',
    description:
      'Comprehensive aesthetic leadership across photography tone, 3D direction, typography, and cohesive brand world-building.',
    tags: ['Art Direction', '3D Tone', 'Vision'],
  },
];
