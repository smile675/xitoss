/**
 * Navigation built from the data, so links to collection pages appear only when
 * those pages exist (WEBSITE_SPEC §3 visibility rule, §4.11 global elements).
 */
import { getLive, hasLive } from './data';

export interface NavLink {
  label: string;
  href: string;
}

export interface Navigation {
  /** header links, in order; Contact is shown separately as a button */
  main: NavLink[];
  contact: NavLink;
  footer: {
    company: NavLink[];
    supportLegal: NavLink[];
  };
}

export async function getNavigation(): Promise<Navigation> {
  const [services, products, clients, research, faqs] = await Promise.all([
    hasLive('services'),
    getLive('products'),
    hasLive('clients'),
    hasLive('research'),
    hasLive('faqs'),
  ]);

  const about = { label: 'About', href: '/about' };
  const clientsLink = { label: 'Clients', href: '/clients' };
  const researchLink = { label: 'Research', href: '/research' };
  const contact = { label: 'Contact us', href: '/contact' };

  const main: NavLink[] = [
    about,
    ...(services ? [{ label: 'Services', href: '/services' }] : []),
    ...(products.length > 0 ? [{ label: 'Products', href: '/products' }] : []),
    ...(clients ? [clientsLink] : []),
    ...(research ? [researchLink] : []),
  ];

  return {
    main,
    contact,
    footer: {
      company: [
        about,
        ...(services ? [{ label: 'Services', href: '/services' }] : []),
        ...(products.length > 0 ? [{ label: 'Products', href: '/products' }] : []),
        ...(clients ? [clientsLink] : []),
        ...(research ? [researchLink] : []),
        { label: 'Contact', href: '/contact' },
      ],
      supportLegal: [
        { label: 'Support', href: '/support' },
        ...(faqs ? [{ label: 'FAQ', href: '/faq' }] : []),
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Refund & Cancellation', href: '/refund-policy' },
      ],
    },
  };
}

/** true when `href` is the current page or a parent section of it */
export function isCurrent(href: string, pathname: string): boolean {
  const path = pathname.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/';
  if (href === '/') return path === '/';
  return path === href || path.startsWith(`${href}/`);
}
