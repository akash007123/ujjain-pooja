import type { PujaCategory } from '../types';
import { IMAGES } from './images';

export const PUJA_CATEGORIES: PujaCategory[] = [
  {
    slug: 'dosh-nivaran-pujas',
    name: 'Dosh Nivaran Pujas',
    sanskritName: 'दोष निवारण पूजा',
    shortDescription:
      'Traditional Vedic ceremonies performed in Ujjain to seek harmony from Mangal, Kaal Sarp, Angarak, and combined dosha alignments.',
    overview:
      'Across generations of Hindu tradition, Ujjain has been regarded as a sacred center for dosh nivaran anushthans. Located along the revered Shipra River and home to the ancient Mangalnath Temple, these ceremonies are conducted using prescribed Vedic mantras, sankalp, and havan rituals.',
    image: IMAGES.havanRitual,
    imageAlt: 'Sacred Vedic havan fire ritual performed in Ujjain temple courtyard',
    iconKey: 'flame',
    keyDeities: 'Lord Mangalnath, Lord Shiva, Rahu-Ketu',
  },
  {
    slug: 'grah-shanti-pujas',
    name: 'Grah Shanti Pujas',
    sanskritName: 'ग्रह शांति पूजा',
    shortDescription:
      'Pacification rituals rooted in Jyotisha and Vedic tradition to invite stillness, clarity, and balanced planetary observance.',
    overview:
      'Grah Shanti rituals honor specific celestial influences described in classical Hindu astrology. Performed with sankalp, kalash sthapan, mantra jaap, and ahuti, these ceremonies emphasize devotion, inner steadiness, and gratitude toward cosmic order.',
    image: IMAGES.pujaSamagri,
    imageAlt: 'Traditional brass lamp, copper kalash, and Vedic puja samagri arranged on cream stone',
    iconKey: 'sun',
    keyDeities: 'Shani Dev, Mangala, Budha, Brihaspati',
  },
  {
    slug: 'navgraha-pujas',
    name: 'Navgraha Pujas',
    sanskritName: 'नवग्रह पूजा',
    shortDescription:
      'Collective worship of the nine celestial bodies with traditional offerings, colored grains, and Vedic recitations.',
    overview:
      'Navgraha Shanti brings all nine planetary deities together in a single structured mandala puja. Traditionally undertaken before significant family milestones, new beginnings, or annual observances, each graha receives specific offerings, flowers, and Vedic hymns.',
    image: IMAGES.vedicPandits,
    imageAlt: 'Three experienced Vedic pandits conducting Navgraha chanting inside sandstone pavilion',
    iconKey: 'orbit',
    keyDeities: 'Surya, Chandra, Mangal, Budha, Guru, Shukra, Shani, Rahu, Ketu',
  },
  {
    slug: 'shiva-pujas',
    name: 'Shiva Pujas',
    sanskritName: 'शिव पूजा एवं अभिषेक',
    shortDescription:
      'Sacred Rudrabhishek, Laghu Rudra, and Mahamrityunjaya recitations honoring the timeless presence of Mahakaleshwar.',
    overview:
      'Ujjain is home to Shri Mahakaleshwar, the revered south-facing (Dakshinamukhi) Jyotirlinga. Shiva rituals in this city carry deep devotional significance, combining Vedic Sri Rudram chants, sacred abhishek dravyas, fresh bilva leaves, and meditative sankalp.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Sacred Rudrabhishek milk offering over a black stone Shivalinga adorned with bilva leaves',
    iconKey: 'droplet',
    keyDeities: 'Lord Mahakaleshwar (Shiva)',
  },
  {
    slug: 'pitru-pujas',
    name: 'Pitru Pujas',
    sanskritName: 'पितृ पूजा एवं तर्पण',
    shortDescription:
      'Reverent ancestral remembrance rituals traditionally offered along the tranquil ghats of the sacred Shipra River.',
    overview:
      'Honoring one’s ancestors (Pitru) is a cherished pillar of Sanatana Dharma. At the historic ghats of Ujjain, families perform Pitra Dosh Shanti, Narayan Nagbali traditions, and tarpan ceremonies with humility, prayer, and charity (daan).',
    image: IMAGES.shipraGhat,
    imageAlt: 'Twilight lamps glowing along the ancient stone ghats of the Shipra River in Ujjain',
    iconKey: 'waves',
    keyDeities: 'Pitru Devatas, Lord Vishnu, Lord Shiva',
  },
  {
    slug: 'special-anushthan',
    name: 'Special Anushthan',
    sanskritName: 'विशेष अनुष्ठान',
    shortDescription:
      'Dedicated multi-pandit Vedic observances including Maha Mangal, Baglamukhi, and Kaal Bhairav protective prayers.',
    overview:
      'Special anushthans are extended spiritual observances tailored for families seeking deep collective prayer and traditional scripture recitations. Multiple learned pandits coordinate mantra counts, havan offerings, and poorna ahuti in serene temple surroundings.',
    image: IMAGES.heroTemple,
    imageAlt: 'Grand carved sandstone temple complex in Ujjain glowing at sunrise',
    iconKey: 'sparkles',
    keyDeities: 'Mahakaleshwar, Kaal Bhairav, Maa Baglamukhi',
  },
  {
    slug: 'daily-special-rituals',
    name: 'Daily and Special Rituals',
    sanskritName: 'दैनिक एवं विशेष पूजन',
    shortDescription:
      'Auspicious family ceremonies including Satyanarayan Katha, Sankalp Puja, and seasonal festive worship in Ujjain.',
    overview:
      'For devotees visiting Ujjain on pilgrimage, family celebrations, or auspicious tithis like Purnima and Ekadashi, these approachable rituals bring together traditional storytelling, kalash worship, and prasad distribution for everyone present.',
    image: IMAGES.pujaSamagri,
    imageAlt: 'Prepared puja thali with diya, saffron, betel leaves, and fresh marigold flowers',
    iconKey: 'flower',
    keyDeities: 'Lord Satyanarayan (Vishnu), Goddess Lakshmi, Lord Ganesha',
  },
];

export function getCategoryBySlug(slug: string): PujaCategory | undefined {
  return PUJA_CATEGORIES.find((cat) => cat.slug === slug);
}
