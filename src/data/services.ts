import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/icons';
import mowingPhoto from '../assets/work/mowing-backyard-patio.jpg';
import fertPhoto from '../assets/work/mowing-large-lot.jpg';
import aerationPhoto from '../assets/work/mowing-backyard-shed-trees.jpg';
import cleanupPhoto from '../assets/work/cleanup-trailer-load.jpg';
import landscapePhoto from '../assets/work/landscaping-new-beds.jpg';
import snowPhoto from '../assets/work/snow-plow-truck.jpg';

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  season: string;
  summary: string;
  intro: string;
  included: string[];
  when: string;
  benefits: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  photo: { src: ImageMetadata; alt: string };
}

const DATA: Omit<Service, 'photo'>[] = [
  {
    slug: 'lawn-mowing',
    title: 'Lawn Mowing & Maintenance',
    short: 'Mowing & Maintenance',
    icon: 'mower',
    season: 'Spring – Fall',
    summary: 'Consistent mowing, crisp edging and clean-up on every visit, so your yard always looks cared for.',
    intro:
      'A well-kept lawn starts with regular, properly-timed mowing. We cut at the right height for your grass, edge the hard lines and blow off the clippings so you come home to a finished yard every time.',
    included: [
      'Mowing at the right height for the season',
      'String trimming around beds, trees and fences',
      'Edging along sidewalks and driveways',
      'Blowing clippings off hard surfaces',
      'Weekly or bi-weekly schedules',
    ],
    when:
      'Most lawns do best with weekly mowing during peak growing season. As growth slows, bi-weekly visits can keep things tidy.',
    benefits: [
      { title: 'Healthier turf', text: 'Cutting at the proper height reduces stress and helps crowd out weeds.' },
      { title: 'Curb appeal', text: 'Sharp edges and clean walkways make the whole property look finished.' },
      { title: 'Your weekends back', text: 'Skip the mower, the gas runs and the clean-up.' },
    ],
    faqs: [
      { q: 'How often should my lawn be mowed?', a: 'Weekly is ideal during the spring and early summer growth surge. Bi-weekly can work later in the season or for slower-growing lawns. We’ll recommend a schedule when we quote your property.' },
      { q: 'Do I need to be home?', a: 'No. As long as we can access the yard (gates unlocked, pets inside), we can take care of everything while you’re away.' },
      { q: 'What happens if it rains?', a: 'We avoid mowing soaked lawns because it can damage turf. Rain-delayed visits are rescheduled as soon as conditions allow.' },
    ],
  },
  {
    slug: 'fertilization',
    title: 'Lawn Fertilization & Weed Control',
    short: 'Fertilization & Weed Control',
    icon: 'sprout',
    season: 'Spring – Fall',
    summary: 'Seasonal feeding and targeted weed control for a thicker, greener lawn.',
    intro:
      'Thick, green grass needs the right nutrients at the right time of year. Our seasonal fertilization and weed control program feeds your lawn and keeps weeds from taking over.',
    included: [
      'Seasonal fertilizer applications',
      'Pre-emergent crabgrass control',
      'Broadleaf weed treatment (dandelions, clover and more)',
      'Spot treatments between visits as needed',
      'Recommendations based on how your lawn responds',
    ],
    when:
      'Applications are timed through the growing season, usually starting in early spring and finishing with a fall feeding that strengthens roots for winter.',
    benefits: [
      { title: 'Deeper green', text: 'Balanced nutrients mean richer color and stronger growth.' },
      { title: 'Fewer weeds', text: 'Pre-emergent and targeted treatments stop weeds before they spread.' },
      { title: 'Thicker turf', text: 'Dense grass naturally resists weeds, drought and wear.' },
    ],
    faqs: [
      { q: 'How many treatments will my lawn need?', a: 'Most programs include several applications spread across the season. We’ll recommend a plan based on your lawn’s condition.' },
      { q: 'Is it safe for kids and pets?', a: 'We’ll let you know how long to keep kids and pets off the lawn after each application, typically until the product has dried.' },
      { q: 'When will I see results?', a: 'Fertilizer usually shows greener color within a couple of weeks. Weeds treated with broadleaf control typically curl and fade over 1–2 weeks.' },
    ],
  },
  {
    slug: 'aeration',
    title: 'Aeration, Overseeding & Lawn Renovation',
    short: 'Aeration & Overseeding',
    icon: 'aerate',
    season: 'Spring & Fall',
    summary: 'Relieve compacted soil, fill in thin spots and bring tired lawns back to life.',
    intro:
      'Over time, soil gets compacted and grass thins out. Core aeration opens the soil so water, air and nutrients reach the roots. Overseeding fills in bare and thin areas, and full renovation rebuilds lawns that need a fresh start.',
    included: [
      'Core aeration across the lawn',
      'Overseeding with grass seed suited to your yard',
      'Bare-spot repair',
      'Full lawn renovation for severely damaged turf',
      'Watering and care instructions after seeding',
    ],
    when:
      'Fall is usually the best time to aerate and overseed, with spring as a second option. Many lawns benefit from aeration once a year.',
    benefits: [
      { title: 'Stronger roots', text: 'Loosened soil lets roots grow deeper and handle heat and drought better.' },
      { title: 'Fuller lawn', text: 'New seed fills in thin, patchy areas.' },
      { title: 'Better results from feeding', text: 'Fertilizer and water reach the root zone instead of running off.' },
    ],
    faqs: [
      { q: 'What are the soil plugs left on my lawn?', a: 'Those are the cores pulled during aeration. Leave them. They break down within a couple of weeks and return nutrients to the soil.' },
      { q: 'How should I water after overseeding?', a: 'New seed needs consistent moisture. Light, frequent watering until germination works best. We’ll give you a simple schedule.' },
      { q: 'Should I aerate every year?', a: 'Lawns with heavy clay soil or lots of foot traffic benefit from yearly aeration. Others can go every other year.' },
    ],
  },
  {
    slug: 'cleanups',
    title: 'Seasonal Cleanups & Leaf Services',
    short: 'Seasonal Cleanups & Leaves',
    icon: 'leaf',
    season: 'Spring & Fall',
    summary: 'Spring and fall cleanups and leaf removal that get your yard ready for the next season.',
    intro:
      'Winter debris, matted leaves and overgrown beds can smother a lawn. Our spring and fall cleanups clear it all out and set your yard up for the season ahead.',
    included: [
      'Leaf removal and haul-away',
      'Clearing sticks, debris and storm litter',
      'Cutting back perennials and ornamental grasses',
      'Bed clean-out and edging',
      'A final mow or lawn tidy-up where needed',
    ],
    when:
      'Spring cleanups happen as the snow melts and the ground firms up. Fall cleanups run after most leaves have dropped, sometimes with a second visit for late-falling trees.',
    benefits: [
      { title: 'Prevents lawn damage', text: 'Matted leaves left over winter can cause mold and dead patches.' },
      { title: 'Ready-to-grow beds', text: 'Clean beds make mulching and planting easy.' },
      { title: 'One less chore', text: 'No more raking marathons or bag-hauling.' },
    ],
    faqs: [
      { q: 'Do you haul away the leaves?', a: 'Yes. Leaf and debris removal is part of the service. Let us know if you’d rather keep leaves for compost.' },
      { q: 'Can I book both spring and fall cleanups?', a: 'Absolutely. Many customers schedule both so the yard is covered at each end of the season.' },
      { q: 'What if my trees drop leaves late?', a: 'We can add a follow-up visit to catch late-falling leaves before the snow arrives.' },
    ],
  },
  {
    slug: 'landscaping',
    title: 'Landscaping & Shrub Care',
    short: 'Landscaping & Shrub Care',
    icon: 'shrub',
    season: 'Spring – Fall',
    summary: 'Shrub trimming, mulching and bed care that keep your landscape neat and healthy.',
    intro:
      'Shrubs, hedges and garden beds frame your home. We keep them shaped, healthy and tidy, and we can refresh beds with new mulch, plants and clean edges.',
    included: [
      'Shrub and hedge trimming',
      'Mulch installation and refreshing',
      'Bed edging and weeding',
      'Planting shrubs, perennials and flowers',
      'Small landscape refresh projects',
    ],
    when:
      'Most shrubs are trimmed in late spring and again mid-to-late summer. Mulch is typically refreshed once a year in spring.',
    benefits: [
      { title: 'Healthier plants', text: 'Proper pruning encourages fuller, healthier growth.' },
      { title: 'Fewer weeds', text: 'A fresh layer of mulch blocks weeds and holds moisture.' },
      { title: 'Polished look', text: 'Defined beds and shaped shrubs make the whole property stand out.' },
    ],
    faqs: [
      { q: 'How often should shrubs be trimmed?', a: 'Most shrubs look best trimmed one to two times per year, depending on the plant and how formal you like the look.' },
      { q: 'Do you supply the mulch and plants?', a: 'Yes, we can supply materials or install ones you’ve picked out. We’ll include it in your quote.' },
      { q: 'Can you redo an overgrown bed?', a: 'Yes. Overgrown beds can be cleared, re-edged, replanted and mulched for a fresh start.' },
    ],
  },
  {
    slug: 'snow-removal',
    title: 'Snow Removal & Ice Management',
    short: 'Snow Removal & Ice',
    icon: 'snow',
    season: 'Winter',
    summary: 'Dependable snow clearing and ice treatment for driveways, walkways and lots.',
    intro:
      'When the snow hits, you need it cleared fast and safely. We clear driveways, walkways and entrances and treat icy areas so you can get where you’re going.',
    included: [
      'Driveway and parking area clearing',
      'Sidewalk, walkway and step shoveling',
      'Ice melt and salt application',
      'Seasonal contracts or per-visit service',
      'Residential and small commercial properties',
    ],
    when:
      'Service is triggered by snowfall. Seasonal customers are on the route automatically, so there’s no need to call each storm.',
    benefits: [
      { title: 'Safer walkways', text: 'Ice treatment helps reduce slips at doors and steps.' },
      { title: 'No early-morning shoveling', text: 'Wake up to a cleared driveway.' },
      { title: 'Peace of mind', text: 'A plan in place before the first storm.' },
    ],
    faqs: [
      { q: 'How much snow before you come out?', a: 'Service starts at a set snowfall depth agreed on in your plan. We’ll go over the trigger depth when we quote.' },
      { q: 'Do you offer seasonal contracts?', a: 'Yes. Seasonal plans keep you on the route for every qualifying snowfall without calling each time.' },
      { q: 'Do you treat for ice?', a: 'Yes. Salt or ice melt can be applied to driveways, walkways and steps as part of your service.' },
    ],
  },
];

/** Real job photos for each service. */
const PHOTOS: Record<string, Service['photo']> = {
  'lawn-mowing': { src: mowingPhoto, alt: 'Freshly striped backyard lawn behind a gray house with a covered patio' },
  fertilization: { src: fertPhoto, alt: 'Large, thick green lawn freshly mowed in stripes beside a tree line' },
  aeration: { src: aerationPhoto, alt: 'Full, healthy backyard lawn under mature shade trees' },
  cleanups: { src: cleanupPhoto, alt: 'Lampson truck and trailer loaded with branches and bagged debris after a cleanup' },
  landscaping: { src: landscapePhoto, alt: 'New landscape beds with fresh black mulch and shrubs along a brick and stone home' },
  'snow-removal': { src: snowPhoto, alt: 'Lampson pickup with a snow plow on a cleared neighborhood street' },
};

export const SERVICES: Service[] = DATA.map((s) => ({ ...s, photo: PHOTOS[s.slug] }));

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
