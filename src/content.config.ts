/**
 * Content collections: one JSON file per object type in src/data/ (WEBSITE_SPEC §5).
 *
 * Every schema is strict: a misspelt or unknown field, a missing required field or a
 * wrong type fails `npm run build` with the file, entry and field named.
 * Duplicate ids and broken references between files are checked in src/lib/data.ts.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ---------- shared field types ----------

/** lowercase-kebab-case id; used in URLs and references, never changed once live */
const id = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id must be lowercase-kebab-case, e.g. "softcard"');

/** site-root path to a file in public/images/, e.g. "/images/products/softcard-hero.png" */
const imagePath = z
  .string()
  .regex(
    /^\/images\/[a-z0-9-]+\/[a-z0-9-]+\.(png|jpe?g|webp|svg|avif)$/,
    'image must be a path like "/images/<type>/<id>-name.png" (lowercase kebab-case)',
  );

/** Lucide icon name, e.g. "qr-code" (https://lucide.dev/icons) */
const icon = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'icon must be a Lucide icon name');

const isoDate = z.iso.date('date must be written as YYYY-MM-DD');
const url = z.url({ protocol: /^https?$/, error: 'must be a full http(s) URL' });
/** an internal path ("/contact") or a full URL */
const href = z
  .string()
  .regex(
    /^(\/[^\s]*|https?:\/\/\S+|mailto:\S+|tel:\S+)$/,
    'must be a path starting with "/", or an http(s):, mailto: or tel: link',
  );

/**
 * true = invented sample data for development. The production build (Cloudflare's build of
 * master) fails while any entry still has it; remove it once the data is real.
 */
const sample = z.boolean().optional();

/** fields every collection item has */
const item = { id, order: z.number(), live: z.boolean(), sample };

// ---------- loaders ----------

/** a JSON array of objects (a collection) */
function jsonArray(fileName: string) {
  return file(`src/data/${fileName}`, {
    parser: (text) => {
      const data: unknown = JSON.parse(text);
      if (!Array.isArray(data)) {
        throw new Error(`src/data/${fileName} must contain a JSON array [ … ]`);
      }
      const seen = new Set<string>();
      for (const entry of data as Array<{ id?: unknown }>) {
        if (typeof entry?.id !== 'string') {
          throw new Error(`src/data/${fileName}: every object needs a string "id"`);
        }
        if (seen.has(entry.id)) {
          throw new Error(`src/data/${fileName}: id "${entry.id}" is used more than once`);
        }
        seen.add(entry.id);
      }
      return data as Array<Record<string, unknown>>;
    },
  });
}

/** a JSON object (a singleton), stored as one entry whose id is the file's base name */
function jsonObject(name: string) {
  return file(`src/data/${name}.json`, {
    parser: (text) => {
      const data: unknown = JSON.parse(text);
      if (data === null || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error(`src/data/${name}.json must contain a single JSON object { … }`);
      }
      return [{ ...(data as Record<string, unknown>), id: name }];
    },
  });
}

// ---------- singletons ----------

const site = defineCollection({
  loader: jsonObject('site'),
  schema: z.strictObject({
    id: z.literal('site'),
    sample,
    siteUrl: url,
    defaultTitle: z.string().min(1),
    titleTemplate: z.string().includes('%s', { error: 'titleTemplate must contain %s' }),
    defaultDescription: z.string().min(1),
    defaultOgImage: imagePath,
    contactFormEndpoint: z.union([z.literal(''), url]),
    contactFormAccessKey: z.string(),
    analyticsId: z.string(),
  }),
});

const company = defineCollection({
  loader: jsonObject('company'),
  schema: z.strictObject({
    id: z.literal('company'),
    sample,
    name: z.string().min(1),
    legalName: z.string().min(1),
    entityType: z.string().min(1),
    motto: z.string().min(1),
    shortDescription: z.string().min(1),
    story: z.array(z.string().min(1)).min(1),
    mission: z.string().min(1),
    vision: z.string().min(1),
    values: z.array(z.strictObject({ title: z.string().min(1), description: z.string().min(1) })),
    foundedYear: z.number().int().min(1900).max(2100).nullable(),
    logo: z.strictObject({ mark: imagePath, markOnDark: imagePath, markMono: imagePath }),
    proprietor: z.strictObject({
      name: z.string().min(1),
      title: z.string().min(1),
      photo: imagePath.nullable(),
      bio: z.string().min(1),
      profile: z
        .strictObject({ label: z.string().min(1), url, icon: imagePath.nullable() })
        .nullable(),
    }),
  }),
});

// ---------- collections ----------

const services = defineCollection({
  loader: jsonArray('services.json'),
  schema: z.strictObject({
    ...item,
    name: z.string().min(1),
    icon,
    summary: z.string().min(1),
    description: z.string().min(1),
    offerings: z.array(z.string().min(1)),
    deliverables: z.array(z.string().min(1)),
    engagementModel: z.string().min(1),
    image: imagePath.nullable(),
    relatedProductIds: z.array(id),
    techChoiceIds: z.array(id),
    /** how a project of this kind runs: 3-4 steps on the service page */
    approach: z
      .array(z.strictObject({ title: z.string().min(1), description: z.string().min(1) }))
      .min(1),
    /** the line in the contact band at the bottom of the service page */
    ctaText: z.string().min(1),
  }),
});

const products = defineCollection({
  loader: jsonArray('products.json'),
  schema: z.strictObject({
    ...item,
    name: z.string().min(1),
    tagline: z.string().min(1),
    /** group from product-groups.json (e.g. ready-to-use licences vs platforms we run) */
    groupId: id,
    /** a badge; separate from `live`, which controls visibility */
    status: z.enum(['live', 'beta', 'coming-soon']),
    featured: z.boolean(),
    logo: imagePath.nullable(),
    heroImage: imagePath.nullable(),
    problem: z.string().min(1),
    audience: z.array(z.string().min(1)),
    features: z.array(
      z.strictObject({ icon, title: z.string().min(1), description: z.string().min(1) }),
    ),
    screenshots: z.array(z.strictObject({ src: imagePath, alt: z.string().min(1) })),
    /** this product's own pricing; null to use its group's pricingNote */
    pricingModel: z.string().min(1).nullable(),
    cta: z.strictObject({ label: z.string().min(1), href, external: z.boolean() }),
    /** how customers of this product get help (Support page) */
    support: z.strictObject({
      note: z.string().min(1),
      link: z.strictObject({ label: z.string().min(1), href }).nullable(),
    }),
  }),
});

const productGroups = defineCollection({
  loader: jsonArray('product-groups.json'),
  schema: z.strictObject({
    ...item,
    title: z.string().min(1),
    description: z.string().min(1),
    /** short selling points shown with the group, e.g. "One-time payment" */
    highlights: z.array(z.strictObject({ icon, label: z.string().min(1) })),
    /** how every product in the group is paid for, stated once; null if each product has its own */
    pricingNote: z.string().min(1).nullable(),
    /** the line in the contact band on each product page of the group */
    ctaText: z.string().min(1),
  }),
});

const processSteps = defineCollection({
  loader: jsonArray('process.json'),
  schema: z.strictObject({
    ...item,
    step: z.number().int().positive(),
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

const branches = defineCollection({
  loader: jsonArray('branches.json'),
  schema: z.strictObject({
    ...item,
    name: z.string().min(1),
    type: z.string().min(1),
    country: z.string().min(1),
    countryCode: z.string().regex(/^[A-Z]{2}$/, 'countryCode must be two capital letters, e.g. BD'),
    legalEntity: z.string().min(1),
    address: z.strictObject({
      line1: z.string(),
      line2: z.string().optional(),
      city: z.string(),
      district: z.string(),
      postalCode: z.string(),
      country: z.string(),
    }),
    mapUrl: url.nullable(),
    image: imagePath.nullable(),
  }),
});

const contacts = defineCollection({
  loader: jsonArray('contacts.json'),
  schema: z.strictObject({
    ...item,
    type: z.enum(['email', 'phone', 'whatsapp', 'support-email']),
    label: z.string().min(1),
    value: z.string().min(1),
    href,
    branchId: id,
    primary: z.boolean(),
  }),
});

/** footer-contacts.json: the Contacts column in the footer */
const footerContacts = defineCollection({
  loader: jsonArray('footer-contacts.json'),
  schema: z.strictObject({
    ...item,
    type: z.enum(['email', 'phone', 'whatsapp', 'softcard']),
    /** email address, phone/WhatsApp number in international form, or Softcard profile id */
    value: z.string().min(1),
  }),
});

const social = defineCollection({
  loader: jsonArray('social.json'),
  schema: z.strictObject({
    ...item,
    platform: z.enum(['linkedin', 'facebook', 'x', 'instagram', 'youtube', 'github']),
    url,
  }),
});

const licenses = defineCollection({
  loader: jsonArray('licenses.json'),
  schema: z.strictObject({
    ...item,
    name: z.string().min(1),
    number: z.string().min(1),
    issuedBy: z.string().min(1),
    branchId: id,
    issueDate: isoDate.nullable(),
    expiryDate: isoDate.nullable(),
    document: imagePath.nullable(),
    showDocument: z.boolean(),
  }),
});

const clients = defineCollection({
  loader: jsonArray('clients.json'),
  schema: z.strictObject({
    ...item,
    name: z.string().min(1),
    logo: imagePath.nullable(),
    website: url.nullable(),
    industry: z.string().min(1),
    country: z.string().min(1),
    /** shown only when both this and `live` are true */
    consentToPublish: z.boolean(),
    projects: z.array(
      z.strictObject({
        title: z.string().min(1),
        summary: z.string().min(1),
        year: z.number().int().min(1990).max(2100),
        serviceIds: z.array(id),
        productId: id.nullable(),
        image: imagePath.nullable(),
        link: url.nullable(),
      }),
    ),
    testimonial: z
      .strictObject({
        quote: z.string().min(1),
        author: z.string().min(1),
        role: z.string().min(1),
        photo: imagePath.nullable(),
      })
      .nullable(),
  }),
});

const research = defineCollection({
  loader: jsonArray('research.json'),
  schema: z.strictObject({
    ...item,
    topic: z.string().min(1),
    abstract: z.string().min(1),
    link: url,
    image: imagePath,
    publishedDate: isoDate.nullable(),
    authors: z.array(z.string().min(1)),
    tags: z.array(z.string().min(1)),
  }),
});

const faqs = defineCollection({
  loader: jsonArray('faqs.json'),
  schema: z.strictObject({
    ...item,
    question: z.string().min(1),
    answer: z.string().min(1),
    category: z.enum(['general', 'products', 'billing', 'support']),
    productId: id.nullable(),
  }),
});

const stats = defineCollection({
  loader: jsonArray('stats.json'),
  schema: z
    .strictObject({
      ...item,
      /** shown as written, e.g. "50+"; only real, checkable numbers */
      value: z.string().min(1).optional(),
      /** instead of `value`: a start year; shown as the years since then plus "+", e.g. 2021 → "5+" */
      countFrom: z.number().int().min(1900).max(2100).optional(),
      label: z.string().min(1),
    })
    .refine((stat) => (stat.value === undefined) !== (stat.countFrom === undefined), {
      error: 'a stat needs either "value" or "countFrom", not both',
    }),
});

const reasons = defineCollection({
  loader: jsonArray('reasons.json'),
  schema: z.strictObject({
    ...item,
    icon,
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

const industries = defineCollection({
  loader: jsonArray('industries.json'),
  schema: z.strictObject({
    ...item,
    icon,
    name: z.string().min(1),
    description: z.string().min(1),
  }),
});

const technologies = defineCollection({
  loader: jsonArray('technologies.json'),
  schema: z.strictObject({
    ...item,
    /** Simple Icons slug, e.g. "postgresql" (https://simpleicons.org) */
    icon: z.string().regex(/^[a-z0-9]+$/, 'icon must be a Simple Icons slug, e.g. "postgresql"'),
    name: z.string().min(1),
    category: z.enum([
      'language',
      'backend',
      'frontend',
      'mobile',
      'data',
      'infrastructure',
      'payments',
    ]),
  }),
});

const techChoices = defineCollection({
  loader: jsonArray('tech-choices.json'),
  schema: z.strictObject({
    ...item,
    /** Lucide icon for the kind of project */
    icon,
    /** the kind of system the client needs, e.g. "Business systems where every record must be right" */
    need: z.string().min(1),
    /** typical projects of this kind */
    examples: z.array(z.string().min(1)).min(1),
    /** recommended technologies, ids from technologies.json; the first is the main choice */
    technologyIds: z.array(id).min(1),
    /** why this stack fits, one sentence each */
    reasons: z.array(z.string().min(1)).min(1),
  }),
});

// ---------- legal pages: src/content/legal/*.md (WEBSITE_SPEC §4.10) ----------

/** Privacy, terms and refund policy. The file name is the URL: privacy-policy.md -> /privacy-policy */
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.strictObject({
    title: z.string().min(1),
    /** meta description for search results */
    description: z.string().min(1),
    /** YYYY-MM-DD (YAML reads it as a date) */
    lastUpdated: z.coerce.date(),
    /** order in the "Other policies" list */
    order: z.number().int(),
  }),
});

export const collections = {
  legal,
  site,
  company,
  services,
  products,
  'product-groups': productGroups,
  process: processSteps,
  branches,
  contacts,
  social,
  'footer-contacts': footerContacts,
  licenses,
  clients,
  research,
  faqs,
  stats,
  reasons,
  industries,
  technologies,
  'tech-choices': techChoices,
};
