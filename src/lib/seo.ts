/**
 * SEO helpers: production detection (DEVELOPMENT_GUIDE §12.3), absolute URLs and the
 * Organization JSON-LD built from the data (WEBSITE_SPEC §4.11).
 */
import { getCompany, getLive, getSite } from './data';

/**
 * Only the Cloudflare build of `master` may be indexed. Cloudflare Workers Builds sets
 * WORKERS_CI_BRANCH; local builds don't, so they are noindex, which is safe.
 */
export function isProductionBuild(): boolean {
  return process.env.WORKERS_CI_BRANCH === 'master';
}

/** absolute URL on the canonical site for a root path such as "/images/brand/logo-mark.png" */
export async function absoluteUrl(path: string): Promise<string> {
  const site = await getSite();
  return new URL(path, site.siteUrl).href;
}

const isPlaceholder = (value: string) => value.trim() === '' || value.includes('[TO CONFIRM');

export async function getOrganizationJsonLd(): Promise<Record<string, unknown>> {
  const [site, company, branches, contacts, social] = await Promise.all([
    getSite(),
    getCompany(),
    getLive('branches'),
    getLive('contacts'),
    getLive('social'),
  ]);

  const email = contacts.find((c) => c.type === 'email' && c.primary)?.value;
  const phone = contacts.find((c) => (c.type === 'phone' || c.type === 'whatsapp') && c.primary);
  const support = contacts.find((c) => c.type === 'support-email');
  const head = branches[0];

  const address =
    head &&
    Object.fromEntries(
      Object.entries({
        '@type': 'PostalAddress',
        streetAddress: head.address.line1,
        addressLocality: head.address.city,
        addressRegion: head.address.district,
        postalCode: head.address.postalCode,
        addressCountry: head.countryCode,
      }).filter(([, value]) => !isPlaceholder(value)),
    );

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    legalName: company.legalName,
    url: site.siteUrl,
    logo: new URL(company.logo.mark, site.siteUrl).href,
    description: company.shortDescription,
    slogan: company.motto,
    ...(company.foundedYear ? { foundingDate: String(company.foundedYear) } : {}),
    founder: { '@type': 'Person', name: company.proprietor.name },
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone.value.replace(/[\s-]/g, '') } : {}),
    ...(address ? { address } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        ...(support ? { email: support.value } : email ? { email } : {}),
        availableLanguage: ['English'],
      },
    ],
    ...(social.length > 0 ? { sameAs: social.map((s) => s.url) } : {}),
  };
}
