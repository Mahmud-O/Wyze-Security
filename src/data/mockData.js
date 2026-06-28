export const cameras = [
  {
    id: 'wyze-cam-v4',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    price: 35.98,
    discountedPrice: 27.98,
    discountBadge: 'Save 22%',
    images: {
      'White': '/images/Wyze_Cam_V4_01.0001.png.svg',
      'Grey': '/images/Wyze Cam gray v4.svg',
      'Black': '/images/Wyze Cam black v4.svg'
    },
    image: '/images/Wyze_Cam_V4_01.0001.png.svg',
    colors: ['White', 'Grey', 'Black']
  },
  {
    id: 'wyze-cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    price: 39.98,
    discountedPrice: 34.98,
    discountBadge: 'Save 12%',
    images: {
      'White': '/images/image 13.svg',
      'Black': '/images/black-cam.svg'
    },
    image: '/images/image 13.svg',
    colors: ['White', 'Black']
  },
  {
    id: 'wyze-cam-floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    price: 89.98,
    discountedPrice: 69.98,
    discountBadge: 'Save 22%',
    images: {
      'White': '/images/floodlight.svg',
      'Black': '/images/black floodlight.svg'
    },
    image: '/images/floodlight.svg',
    colors: ['White', 'Black']
  },
  {
    id: 'wyze-duo-cam-doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    price: 69.98,
    discountedPrice: null,
    discountBadge: null,
    images: {
      'Default': '/images/doorbell.svg'
    },
    image: '/images/doorbell.svg',
    colors: []
  },
  {
    id: 'wyze-battery-cam-pro',
    name: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    price: 89.98,
    discountedPrice: null,
    discountBadge: null,
    images: {
      'White': '/images/battery cam.svg',
      'Black': '/images/black battery cam.svg'
    },
    image: '/images/battery cam.svg',
    colors: ['White', 'Black']
  }
];

export const sensors = [
  {
    id: 'motion-sensor',
    name: 'Wyze Sense Motion Sensor',
    price: 29.99,
    discountedPrice: null,
    image: '/images/Wyze Sense Motion Sensor.svg'
  },
  {
    id: 'sense-hub',
    name: 'Wyze Sense Hub (Required)',
    price: 29.92,
    discountedPrice: 0, // FREE
    image: '/images/Wyze Sense Hub.svg'
  }
];

export const accessories = [
  {
    id: 'microsd-card-256',
    name: 'Wyze MicroSD Card (256GB)',
    price: 20.98,
    discountedPrice: null,
    image: '/images/micro-sd-card.svg'
  }
];

export const plans = [
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    image: '/images/cam ulim.svg',
    price: 12.99,
    discountedPrice: 9.99,
    description: 'Our most comprehensive plan.',
    billingPeriod: 'mo'
  }
];
