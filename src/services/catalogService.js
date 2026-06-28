import { accessories, cameras, plans, sensors } from '../data/mockData';

const catalogSections = [
  {
    id: 'cameras',
    title: 'Choose your cameras',
    reviewTitle: 'Cameras',
    step: 1,
    icon: 'mdi:cctv',
    nextStep: 2,
    nextLabel: 'Next: Choose your plan',
    products: cameras
  },
  {
    id: 'plans',
    title: 'Choose your plan',
    reviewTitle: 'Plan',
    step: 2,
    icon: 'mdi:shield-outline',
    nextStep: 3,
    nextLabel: 'Next: Choose your sensors',
    products: plans
  },
  {
    id: 'sensors',
    title: 'Choose your sensors',
    reviewTitle: 'Sensors',
    step: 3,
    icon: 'mdi:access-point',
    nextStep: 4,
    nextLabel: 'Next: Add extra protection',
    products: sensors
  },
  {
    id: 'accessories',
    title: 'Add extra protection',
    reviewTitle: 'Accessories',
    step: 4,
    icon: 'mdi:grid',
    nextStep: 1,
    nextLabel: 'Back to cameras',
    products: accessories
  }
];

export const getCatalogSections = () => catalogSections;


