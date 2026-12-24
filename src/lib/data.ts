/**
 * The only way pages and components read business data (WEBSITE_SPEC §3 "Visibility rule").
 *
 *   getLive('products')    live items, sorted by `order`
 *   hasLive('research')    true if at least one item is live
 *   getById('products', 'softcard')  one item by id, live or not (undefined if missing)
 *   getSite() / getCompany()  the singletons
 *
 * Never filter by `live` by hand. Clients also need `consentToPublish: true` to count as live.
 *
 * The first call also checks things the schemas can't: every reference between files
 * (relatedProductIds, techChoiceIds, branchId, productId, serviceIds) must point to an existing id, and
 * every icon must be a Lucide icon name (or a Simple Icons slug for technologies).
 * A broken reference throws, which fails `npm run build`.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { isIconName } from './icons';
import { isBrandIcon } from './brand-icons';
import { isProductionBuild } from './env';

/** collections whose items have `id`, `order` and `live` */
export type ItemCollection =
  | 'services'
  | 'products'
  | 'product-groups'
  | 'process'
  | 'branches'
  | 'contacts'
  | 'social'
  | 'footer-contacts'
  | 'licenses'
  | 'clients'
  | 'research'
  | 'faqs'
  | 'stats'
  | 'reasons'
  | 'industries'
  | 'technologies'
  | 'tech-choices';

const ALL_ITEM_COLLECTIONS: ItemCollection[] = [
  'services',
  'products',
  'product-groups',
  'process',
  'branches',
  'contacts',
  'social',
  'footer-contacts',
  'licenses',
  'clients',
  'research',
  'faqs',
  'stats',
  'reasons',
  'industries',
  'technologies',
  'tech-choices',
];

export type Item<C extends ItemCollection> = CollectionEntry<C>['data'];

async function all<C extends ItemCollection>(collection: C): Promise<Item<C>[]> {
  await ensureValid();
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  return entries.map((entry) => entry.data);
}

function isLive(collection: ItemCollection, data: { live: boolean }): boolean {
  if (!data.live) return false;
  if (collection === 'clients') return (data as Item<'clients'>).consentToPublish;
  return true;
}

/** Live items of a collection, sorted by `order` (then `id`, so the order is stable). */
export async function getLive<C extends ItemCollection>(collection: C): Promise<Item<C>[]> {
  const items = await all(collection);
  return items
    .filter((data) => isLive(collection, data))
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}

/** True if the collection has at least one live item (decides if its page and nav link exist). */
export async function hasLive(collection: ItemCollection): Promise<boolean> {
  return (await getLive(collection)).length > 0;
}

/** One item by id, whether live or not. Check `.live` before showing it. */
export async function getById<C extends ItemCollection>(
  collection: C,
  id: string,
): Promise<Item<C> | undefined> {
  return (await all(collection)).find((data) => data.id === id);
}

/** Live items from a list of ids, in the list's order; missing or hidden ids are skipped. */
export async function getLiveByIds<C extends ItemCollection>(
  collection: C,
  ids: readonly string[],
): Promise<Item<C>[]> {
  const live = await getLive(collection);
  return ids.flatMap((id) => live.filter((data) => data.id === id));
}

async function singleton<C extends 'site' | 'company'>(
  name: C,
): Promise<CollectionEntry<C>['data']> {
  const [entry] = (await getCollection(name)) as CollectionEntry<C>[];
  if (!entry) throw new Error(`src/data/${name}.json is missing or empty`);
  return entry.data;
}

export const getSite = () => singleton('site');
export const getCompany = () => singleton('company');

// ---------- reference checks ----------

let validation: Promise<void> | undefined;

/** Runs the reference checks once per build; every helper above awaits it. */
export function ensureValid(): Promise<void> {
  validation ??= validateReferences();
  return validation;
}

async function idsOf(collection: ItemCollection): Promise<Set<string>> {
  const entries = await getCollection(collection);
  return new Set(entries.map((entry) => entry.data.id));
}

async function validateReferences(): Promise<void> {
  const [productIds, serviceIds, branchIds] = await Promise.all([
    idsOf('products'),
    idsOf('services'),
    idsOf('branches'),
  ]);
  const errors: string[] = [];
  const check = (ids: Set<string>, ref: string | null, where: string, target: string) => {
    if (ref !== null && !ids.has(ref)) {
      errors.push(`${where} refers to "${ref}", but src/data/${target}.json has no such id`);
    }
  };

  const checkIcon = (name: string, where: string) => {
    if (!isIconName(name)) {
      errors.push(
        `${where} icon "${name}" is not a Lucide icon name (see https://lucide.dev/icons)`,
      );
    }
  };

  const groupIds = await idsOf('product-groups');
  for (const { data } of await getCollection('product-groups')) {
    data.highlights.forEach((highlight, i) => {
      checkIcon(highlight.icon, `product-groups.json "${data.id}" highlights[${i}]`);
    });
  }
  for (const { data } of await getCollection('products')) {
    check(groupIds, data.groupId, `products.json "${data.id}" groupId`, 'product-groups');
    data.features.forEach((feature, i) => {
      checkIcon(feature.icon, `products.json "${data.id}" features[${i}]`);
    });
  }
  for (const name of ['reasons', 'industries'] as const) {
    for (const { data } of await getCollection(name)) {
      checkIcon(data.icon, `${name}.json "${data.id}"`);
    }
  }
  for (const { data } of await getCollection('technologies')) {
    if (!isBrandIcon(data.icon)) {
      errors.push(
        `technologies.json "${data.id}" icon "${data.icon}" is not a Simple Icons slug (see https://simpleicons.org)`,
      );
    }
  }
  const technologyIds = await idsOf('technologies');
  const techChoiceIds = await idsOf('tech-choices');
  for (const { data } of await getCollection('tech-choices')) {
    checkIcon(data.icon, `tech-choices.json "${data.id}"`);
    for (const ref of data.technologyIds) {
      check(technologyIds, ref, `tech-choices.json "${data.id}" technologyIds`, 'technologies');
    }
  }
  for (const { data } of await getCollection('services')) {
    checkIcon(data.icon, `services.json "${data.id}"`);
    for (const ref of data.relatedProductIds) {
      check(productIds, ref, `services.json "${data.id}" relatedProductIds`, 'products');
    }
    for (const ref of data.techChoiceIds) {
      check(techChoiceIds, ref, `services.json "${data.id}" techChoiceIds`, 'tech-choices');
    }
  }
  for (const name of ['contacts', 'licenses'] as const) {
    for (const { data } of await getCollection(name)) {
      check(branchIds, data.branchId, `${name}.json "${data.id}" branchId`, 'branches');
    }
  }
  for (const { data } of await getCollection('faqs')) {
    check(productIds, data.productId, `faqs.json "${data.id}" productId`, 'products');
  }
  for (const { data } of await getCollection('clients')) {
    data.projects.forEach((project, i) => {
      const where = `clients.json "${data.id}" projects[${i}]`;
      check(productIds, project.productId, `${where} productId`, 'products');
      for (const ref of project.serviceIds) {
        check(serviceIds, ref, `${where} serviceIds`, 'services');
      }
    });
  }
  // Release guard: sample data must never reach the live site.
  if (isProductionBuild()) {
    const names = ['site', 'company', ...ALL_ITEM_COLLECTIONS] as const;
    for (const name of names) {
      for (const { data } of await getCollection(name)) {
        if ((data as { sample?: boolean }).sample) {
          errors.push(`${name}.json "${data.id}" is still marked "sample": true`);
        }
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(`Invalid data in src/data:\n  - ${errors.join('\n  - ')}`);
  }
}
