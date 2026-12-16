/**
 * Business details — edit this one file to update the whole site.
 * Anything left empty is hidden automatically (no placeholder text goes live).
 */
export const SITE = {
  name: 'Lampson Lawn Service',
  shortName: 'Lampson',
  description:
    'Lawn mowing, fertilization, aeration, cleanups, landscaping and snow removal in Springfield, Nixa, Ozark and nearby towns. Request a free quote online.',

  /** Jobber request form — every "Request a Quote" button uses this. */
  quoteUrl:
    'https://clienthub.getjobber.com/hubs/04dd9f87-8446-4d4d-8854-729e25693929/public/requests/4849593/new',
  /** Separate Jobber form for snow removal. Used on every quote button on the Snow Removal page. */
  snowQuoteUrl:
    'https://clienthub.getjobber.com/hubs/04dd9f87-8446-4d4d-8854-729e25693929/public/requests/5434379/new',

  /** Leave '' to hide. Format phone however it should display. */
  phone: '417-207-1577',
  /** Leave '' to hide. */
  email: 'LampsonLawn@outlook.com',

  /** Primary city/region. Used in copy + SEO. */
  region: 'Springfield, MO',

  /** Towns served. Shown on /service-area and in schema. */
  serviceArea: ['Springfield', 'Nixa', 'Willard', 'Ozark', 'Republic', 'Battlefield'],

  /** Shown in the footer and on /contact. `days` can be '' to show the time alone. */
  hours: [{ days: 'Monday – Friday', time: '8am – 5pm' }] as { days: string; time: string }[],
  /** Same hours for search engines (schema.org format). Keep in step with `hours`. */
  openingHours: ['Mo-Fr 08:00-17:00'],

  social: {
    facebook: 'https://www.facebook.com/LampsonLawn',
    instagram: '',
    /** Google Business Profile / reviews link */
    google: '',
  },

  /** Google rating shown above the reviews. Update now and then; set to null to hide. */
  googleRating: { score: 4.8, count: 58 } as { score: number; count: number } | null,

  /** Real Google reviews (Dec 2026), lightly trimmed. Section hides while empty. */
  testimonials: [
    {
      quote:
        'Highly recommend Jake and his team! He truly cares about his clients and you can see it in his work as well! Communication is impeccable.',
      name: 'Abbey C.',
    },
    {
      quote:
        'Jake came out and took care of poison ivy that I’ve paid 4 other people to get rid of!!! It hasn’t come back since he sprayed, and he responded in a timely manner.',
      name: 'Marissa L.',
    },
    {
      quote:
        'Lampson has been mowing my lawn all summer. Great work, communication and follow up. They work around my two small dogs with no issues when mowing in the fenced area.',
      name: 'Donald B.',
    },
    {
      quote:
        'He gave me a fair bid, showed up earlier than planned, and knocked it out quickly.',
      name: 'Jesse J.',
    },
    {
      quote:
        'I couldn’t be happier with the snow plowing service we had!!! Lampson Lawn Service was precise and diligent to ensure the safety of our staff and clients.',
      name: 'R+R Therapeutics Center',
    },
    {
      quote:
        'Really happy with how the yard turned out! They did a thorough job and left everything looking clean and well cared for. Friendly, easy to work with, and great attention to detail.',
      name: 'Anthony R.',
    },
  ] as { quote: string; name: string; location?: string }[],
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/service-area/', label: 'Service Area' },
  { href: '/contact/', label: 'Contact' },
];
