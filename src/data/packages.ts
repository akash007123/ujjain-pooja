import type { PujaPackage } from '../types';

export interface FeaturedPackageBundle {
  id: string;
  name: string;
  tagline: string;
  samplePrice: number;
  duration: string;
  pandits: string;
  bestFor: string;
  recommended?: boolean;
  highlights: string[];
  targetPujaSlug: string;
}

export const FEATURED_PACKAGES: FeaturedPackageBundle[] = [
  {
    id: 'bundle-individual',
    name: 'Essential Vedic Sankalp',
    tagline: 'Focused single-pandit ceremony for individuals or couples',
    samplePrice: 3100,
    duration: '1.5 – 2 Hours',
    pandits: '1 Experienced Vedic Pandit',
    bestFor: 'Individual devotees & quick Ujjain temple visits',
    highlights: [
      'Traditional Ganesh & Kalash Sthapan',
      'Personalized Sankalp in your name & gotra',
      'Complete fresh samagri & floral offerings',
      'Prasad & blessing thread after completion',
    ],
    targetPujaSlug: 'mangal-dosh-puja',
  },
  {
    id: 'bundle-standard',
    name: 'Complete Sampurna Vidhi',
    tagline: 'Most chosen full-procedure ceremony with sacred Havan',
    samplePrice: 5100,
    duration: '2.5 – 3.5 Hours',
    pandits: '2 – 3 Learned Pandits',
    bestFor: 'Families seeking traditional dosh nivaran & havan',
    recommended: true,
    highlights: [
      'Full classical Puja Vidhi & Vedic mantra jaap',
      'Dedicated Havan with copper kund & pure ghee',
      'All seasonal fruits, herbs, vastra & samagri included',
      'Optional video call update for remote family members',
    ],
    targetPujaSlug: 'kaal-sarp-dosh-puja',
  },
  {
    id: 'bundle-maha-anushthan',
    name: 'Grand Maha Anushthan',
    tagline: 'Elaborate multi-pandit observance with extended mantra jaap',
    samplePrice: 11000,
    duration: '4 – 6 Hours (or 2 Days)',
    pandits: '5 Vedic Scholars (Acharyas)',
    bestFor: 'Extended families, combined doshas & special vows',
    highlights: [
      'Extended Sankalp with Panchang & Navgraha Mandala',
      'Higher Vedic mantra recitation count with Poorna Ahuti',
      'Dedicated temple pavilion & family seating arrangements',
      'Guided assistance for Ujjain darshan itinerary planning',
    ],
    targetPujaSlug: 'sarva-dosh-nivaran-puja',
  },
];

export function buildStandardPackages(
  basePrice: number,
  baseDuration: string,
  customHighlights?: string[]
): PujaPackage[] {
  const essential = Math.round(basePrice / 100) * 100;
  const complete = Math.round((basePrice * 1.55) / 100) * 100;
  const grand = Math.round((basePrice * 2.65) / 100) * 100;

  return [
    {
      id: 'essential',
      name: 'Essential Puja',
      subtitle: 'Individual / Couple',
      price: essential,
      pandits: '1 Vedic Pandit',
      duration: baseDuration,
      samagriIncluded: true,
      includes: [
        'Sankalp recitation with name & gotra',
        'Core Vedic mantra chanting & Abhishek / Poojan',
        'Fresh flowers, Kumkum, Akshat & pure ghee diya',
        'Sacred prasad & mauli raksha sutra',
      ],
    },
    {
      id: 'sampurna',
      name: 'Sampurna Vidhi',
      subtitle: 'With Havan & Extended Chanting',
      price: complete,
      pandits: '2 – 3 Vedic Pandits',
      duration: baseDuration,
      samagriIncluded: true,
      recommended: true,
      includes: customHighlights ?? [
        'Complete traditional Puja Vidhi & Kalash Sthapan',
        'Full Navgraha & Gauri-Ganesh invocation',
        'Dedicated Havan ceremony with herbal samagri',
        'Remote family video glimpse on request',
        'Prasad & blessing packet',
      ],
    },
    {
      id: 'maha-anushthan',
      name: 'Maha Anushthan',
      subtitle: 'Multi-Pandit Extended Observance',
      price: grand,
      pandits: '5 Vedic Scholars',
      duration: 'Extended Half-Day / Multi-Session',
      samagriIncluded: true,
      includes: [
        'All inclusions of Sampurna Vidhi package',
        'Extended Vedic mantra jaap count by 5 acharyas',
        'Grand Poorna Ahuti & traditional Brahman Bhojan sankalp',
        'Reserved comfortable seating for up to 8 family members',
        'Dedicated coordinator support in Ujjain',
      ],
    },
  ];
}
