export const projectCategories = {
  warmtepompen: { label: 'Warmtepompen', service: 'warmtepompen' },
  verwarming: { label: 'Cv en verwarming', service: 'service-onderhoud' },
  airconditioning: { label: 'Airconditioning', service: 'airconditioning' },
  'service-onderhoud': { label: 'Service en onderhoud', service: 'service-onderhoud' },
} as const;
export type ProjectCategory = keyof typeof projectCategories;
