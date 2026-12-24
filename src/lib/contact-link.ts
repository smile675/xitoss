/**
 * Links and display text for a footer contact (footer-contacts.json). A Softcard profile is
 * treated like any other contact: its value is the profile id, which becomes
 * https://softcard.online/p/<id> and is shown as @<id>.
 */
export type ContactType = 'email' | 'phone' | 'whatsapp' | 'softcard';

const digits = (value: string) => value.replace(/[^\d]/g, '');

export function contactHref(type: ContactType, value: string): string {
  switch (type) {
    case 'email':
      return `mailto:${value}`;
    case 'phone':
      return `tel:+${digits(value)}`;
    case 'whatsapp':
      return `https://wa.me/${digits(value)}`;
    case 'softcard':
      return `https://softcard.online/p/${encodeURIComponent(value)}`;
  }
}

export function contactText(type: ContactType, value: string): string {
  return type === 'softcard' ? `@${value}` : value;
}

/** what a screen reader hears, e.g. "Email: info@xitoss.com" */
export const contactName: Record<ContactType, string> = {
  email: 'Email',
  phone: 'Phone',
  whatsapp: 'WhatsApp',
  softcard: 'Softcard profile',
};

/** links that leave the site open in a new tab */
export const isExternal = (type: ContactType) => type === 'whatsapp' || type === 'softcard';
