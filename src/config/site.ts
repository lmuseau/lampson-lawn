/**
 * Business details — edit this one file to update the whole site.
 * Anything left empty is hidden automatically (no placeholder text goes live).
 */
export const SITE = {
  name: 'Lampson Lawn Service',
  shortName: 'Lampson',
  description:
    'Lampson Lawn Service offers lawn mowing, fertilization, aeration, seasonal cleanups, landscaping and snow removal. Request a free quote online.',

  /** Jobber request form — every "Request a Quote" button uses this. */
  quoteUrl:
    'https://clienthub.getjobber.com/hubs/04dd9f87-8446-4d4d-8854-729e25693929/public/requests/4849593/new',

  /** TODO: fill in. Leave '' to hide. Format phone however it should display. */
  phone: '',
  email: '',

  /** TODO: primary city/region, e.g. 'Springfield, IL'. Used in copy + SEO. */
  region: '',

  /** TODO: towns/neighborhoods served. Shown on /service-area and in schema. */
  serviceArea: [] as string[],

  /** TODO: e.g. [{ days: 'Mon – Fri', time: '7am – 6pm' }] */
  hours: [] as { days: string; time: string }[],

  social: {
    facebook: '',
    instagram: '',
    /** Google Business Profile / reviews link */
    google: '',
  },

  /** TODO: real customer reviews only. Section hides while empty. */
  testimonials: [] as { quote: string; name: string; location?: string }[],
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/service-area/', label: 'Service Area' },
  { href: '/contact/', label: 'Contact' },
];
