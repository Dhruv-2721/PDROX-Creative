export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  artifact: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understanding the brand, audience, and creative direction.',
    artifact: 'Brief · Audit · Mood Territory',
  },
  {
    number: '02',
    title: 'CONCEPT',
    description: 'Exploring visual ideas and creative possibilities.',
    artifact: 'Sketches · Type Studies · Directions',
  },
  {
    number: '03',
    title: 'DESIGN',
    description: 'Building polished and meaningful visual experiences.',
    artifact: 'Identity · Mockups · Craft Refinement',
  },
  {
    number: '04',
    title: 'DELIVER',
    description: 'Preparing final assets ready for real-world use.',
    artifact: 'Final Files · Guidelines · Launch Support',
  },
];
