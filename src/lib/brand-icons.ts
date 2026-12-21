/**
 * Technology logos from Simple Icons (CC0), looked up by slug ("postgresql").
 * Only used for the technology stack; brand names and logos belong to their owners.
 */
import * as simpleIcons from 'simple-icons';

export interface BrandIcon {
  title: string;
  path: string;
  hex: string;
}

const bySlug = new Map<string, BrandIcon>(
  Object.values(simpleIcons as unknown as Record<string, BrandIcon & { slug?: string }>)
    .filter((icon) => typeof icon === 'object' && icon !== null && typeof icon.slug === 'string')
    .map((icon) => [icon.slug as string, { title: icon.title, path: icon.path, hex: icon.hex }]),
);

export function findBrandIcon(slug: string): BrandIcon | undefined {
  return bySlug.get(slug);
}

export function isBrandIcon(slug: string): boolean {
  return bySlug.has(slug);
}
