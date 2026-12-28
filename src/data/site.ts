export const BUSINESS = {
  name: 'ScrapHome',
  wordmark: 'AJ Traders',
  phoneDisplay: '+91 9965937339',
  phoneHref: 'tel:+919965937339',
  email: 'novamobilespdm@gmail.com',
  emailHref: 'mailto:novamobilespdm@gmail.com',
  whatsappHref:
    'https://wa.me/919965937339?text=Hi%2C%20I%20have%20metal%20scrap%20for%20pickup%20in%20Coimbatore',
  addressLine1: 'Palladam',
  addressLine2: 'Tiruppur, TN 641664, India',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3916.7373074041907!2d77.288412!3d10.98319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU4JzU5LjUiTiA3N8KwMTcnMTguMyJF!5e0!3m2!1sen!2sin!4v1773307369425!5m2!1sen!2sin',
} as const;

export interface ServiceItem {
  id: string;
  symbol: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-1',
    symbol: '\u2316',
    title: 'Available for Coimbatore only',
    description: 'Exclusively serving the Coimbatore region with dedicated local support.',
  },
  {
    id: 'service-2',
    symbol: '\u2302',
    title: 'Door step pickup',
    description: 'No need to travel. We come directly to your home at your convenience.',
  },
  {
    id: 'service-3',
    symbol: '\u29D6',
    title: 'Save your time',
    description: 'Quick schedules and efficient collection process to value your time.',
  },
];

export const MATERIALS_ACCEPTED = [
  'Iron & Steel Scrap',
  'Copper & Brass Scrap',
  'Aluminium Scrap',
  'Stainless Steel Scrap',
  'Industrial & Lathe/Factory Metal Waste',
  'Electrical Cable & Motor Scrap',
] as const;

export const SERVICE_AREAS = [
  'Peelamedu',
  'Ganapathy',
  'Gandhipuram',
  'SIDCO Industrial Estate',
  'Kurichi',
  'Sulur',
  'Singanallur',
  'Thudiyalur',
  'Saravanampatti',
] as const;

export const SHOWCASE_SLIDES = [
  {
    title: 'Metal Scrap',
    image: '/assets/hero.png',
    background: '#c4dfc9',
    color: '#092416',
    imageScale: 1.0,
    alt: 'ScrapHome metal scrap pickup service in Coimbatore',
  },
  {
    title: 'Doorstep Pickup',
    image: '/assets/service.png',
    background: '#bdd9ce',
    color: '#0a261f',
    imageScale: 1.0,
    alt: 'Doorstep metal scrap pickup truck in Coimbatore',
  },
  {
    title: 'Zero Waste',
    image: '/assets/about.png',
    background: '#d0e3d1',
    color: '#0d2616',
    imageScale: 0.95,
    alt: 'Eco-friendly metal scrap recycling in Coimbatore',
  },
];
