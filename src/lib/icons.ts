/**
 * Lucide icons by name, as written in the JSON data ("qr-code", "chart-line").
 * Names are the canonical ones from https://lucide.dev/icons (not the old aliases).
 */
import { icons } from '@lucide/astro';

export type IconComponent = (typeof icons)[keyof typeof icons];

const toExportName = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

export function findIcon(name: string): IconComponent | undefined {
  return (icons as Record<string, IconComponent>)[toExportName(name)];
}

export function isIconName(name: string): boolean {
  return findIcon(name) !== undefined;
}
