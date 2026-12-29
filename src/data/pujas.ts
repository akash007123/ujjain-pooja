import type { Puja, PujaCategorySlug } from '../types';
import { PUJAS_PART_1 } from './pujasPart1';
import { PUJAS_PART_2 } from './pujasPart2';

export const ALL_PUJAS: Puja[] = [...PUJAS_PART_1, ...PUJAS_PART_2];

export const POPULAR_PUJAS: Puja[] = ALL_PUJAS.filter((puja) => puja.featured).slice(0, 8);

export function getPujaBySlug(slug: string): Puja | undefined {
  return ALL_PUJAS.find((puja) => puja.slug === slug);
}

export function getPujasByCategory(category: PujaCategorySlug): Puja[] {
  return ALL_PUJAS.filter((puja) => puja.category === category);
}
