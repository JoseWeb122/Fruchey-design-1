export type Category = "Lawn Care" | "Landscaping" | "Seasonal Care" | "Property Maintenance";

export const CATEGORIES: (Category | "All")[] = [
  "All",
  "Lawn Care",
  "Landscaping",
  "Seasonal Care",
  "Property Maintenance",
];

export const SERVICE_IMG = {
  hero: "images/hero.jpg",
  trustMain: "images/trust-main.jpg",
  trustA: "images/trust-a.jpg",
  trustB: "images/trust-b.jpg",
  spring: "images/season-spring.jpg",
  summer: "images/season-summer.jpg",
  fall: "images/season-fall.jpg",
  winter: "images/season-winter.jpg",
  workA: "images/work-a.jpg",
  workB: "images/work-b.jpg",
} as const;

export interface Service {
  id: string;
  title: string;
  category: Category;
  blurb: string;
  detail: string;
  points: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: "lawn-mowing",
    title: "Lawn Mowing",
    category: "Lawn Care",
    blurb:
      "Professional mowing, trimming, and blowing clippings from sidewalks, walkways, and driveways.",
    detail:
      "A consistent mow schedule is the backbone of a healthy lawn. We cut at the height your turf actually wants, alternate direction to prevent compaction, and leave every hard surface blown clean when we go.",
    points: [
      "Professional mowing at a height set for your turf",
      "Trimming around beds, fences and obstacles",
      "Clippings blown from walkways and driveways",
      "Consistent scheduling across the growing season",
      "Residential and commercial properties",
    ],
    image: SERVICE_IMG.trustA,
  },
  {
    id: "mulching",
    title: "Mulching",
    category: "Landscaping",
    blurb:
      "Landscape bed cleanup, shrub trimming, weed removal, bed edging, weed prevention, and mulch installation.",
    detail:
      "Mulch does more than look finished — it holds moisture, suppresses weeds and protects root zones. We prep the bed first, then install an even, properly deep layer with a clean edge against the turf.",
    points: [
      "Landscape bed cleanup and weed removal",
      "Shrub trimming before installation",
      "Bed edging for a defined border",
      "Pre-emergent weed prevention options",
      "Fresh mulch installation at correct depth",
    ],
    image: SERVICE_IMG.trustB,
  },
  {
    id: "river-rock",
    title: "River Rock Installation",
    category: "Landscaping",
    blurb: "Beautiful landscape bed enhancements with different rock sizes and colors.",
    detail:
      "A low-maintenance alternative to mulch in high-drainage areas and along foundations. We help select stone size and colour that reads against your home's hardscape, then set it over landscape fabric for a lasting result.",
    points: [
      "Stone selection by size, colour and use",
      "Foundation, bed and pathway applications",
      "Landscape fabric beneath the stone",
      "Drainage-friendly, low-maintenance finish",
      "Paired with bed edging where needed",
    ],
    image: SERVICE_IMG.workA,
  },
  {
    id: "aeration",
    title: "Core Aeration & Overseeding",
    category: "Lawn Care",
    blurb:
      "Improve lawn health by allowing air, water, and nutrients to reach the roots while encouraging new grass growth.",
    detail:
      "Compacted soil starves a lawn. Core aeration pulls thousands of small plugs to reopen the soil profile, and overseeding immediately after puts new seed into those openings where it has the best chance to establish.",
    points: [
      "Core aeration to relieve soil compaction",
      "Air, water and nutrient reach the root zone",
      "Overseeding to encourage new grass growth",
      "Best paired with a fall feeding",
      "Scheduled for spring or fall conditions",
    ],
    image: SERVICE_IMG.summer,
  },
  {
    id: "fertilization",
    title: "Lawn Fertilization & Weed Prevention",
    category: "Lawn Care",
    blurb:
      "Lawn treatment options designed to support healthier, fuller grass and manage unwanted weeds.",
    detail:
      "A seasonal program timed to how grass actually grows in northwest Ohio — feeding when the lawn can use it, and targeting weeds before they establish rather than after they've taken hold.",
    points: [
      "Seasonal feeding timed to growth cycles",
      "Pre-emergent weed prevention options",
      "Post-emergent spot treatment options",
      "Supports thicker, fuller turf",
      "Programs tailored to the property",
    ],
    image: SERVICE_IMG.hero,
  },
  {
    id: "gutter-cleaning",
    title: "Gutter Cleaning",
    category: "Property Maintenance",
    blurb: "Remove leaves and debris to help maintain proper drainage and protect the property.",
    detail:
      "Blocked gutters overflow into fascia, soffits and foundations. We clear the run, flush the downspouts and check for areas that need attention before the water has anywhere to go.",
    points: [
      "Full gutter run cleared of leaves and debris",
      "Downspouts checked and flushed",
      "Walk-around for drainage concerns",
      "Best scheduled before late fall rains",
      "Available with fall cleanup",
    ],
    image: SERVICE_IMG.workB,
  },
  {
    id: "cleanups",
    title: "Spring & Fall Cleanups",
    category: "Seasonal Care",
    blurb:
      "Seasonal outdoor cleanup, trimming, pruning, bed cleanup, and leaf removal.",
    detail:
      "The two transitions that decide how a property looks all year. Spring opens the season with removal and bed preparation; fall closes it with leaf haul-off, pruning and put-to-bed work.",
    points: [
      "Leaf removal and haul-off",
      "Trimming and pruning",
      "Landscape bed cleanup",
      "Debris removal from turf and beds",
      "Bed preparation for the season ahead",
    ],
    image: SERVICE_IMG.fall,
  },
  {
    id: "bed-edging",
    title: "Bed Edging",
    category: "Landscaping",
    blurb: "Create clean, defined borders around landscape beds for a polished appearance.",
    detail:
      "A spade-cut edge is the single quickest way to make a property look professionally maintained. We cut a crisp trench line where bed meets turf so mulch stays put and the mower has a line to follow.",
    points: [
      "Hand-cut trench edge along beds",
      "Stops mulch washing into the lawn",
      "Gives mowing and trimming a clean line",
      "Pairs with mulching or stone refresh",
      "Re-cut annually to hold the definition",
    ],
    image: SERVICE_IMG.trustMain,
  },
  {
    id: "shrub-trimming",
    title: "Bush & Shrub Trimming or Removal",
    category: "Property Maintenance",
    blurb: "Keep outdoor spaces neat with professional shrub maintenance and removal services.",
    detail:
      "Pruned to the plant's own growth habit rather than sheared into a blob. Where a shrub has outgrown its space or failed, we remove it cleanly and repair the bed so the gap never reads as a gap.",
    points: [
      "Shape pruning timed to each species",
      "Hedge and foundation shrub maintenance",
      "Overgrown or failed shrub removal",
      "Root and stump cleanup on removal",
      "Bed repair and mulch backfill",
    ],
    image: SERVICE_IMG.spring,
  },
  {
    id: "snow-removal",
    title: "Snow Plowing & Ice Management",
    category: "Seasonal Care",
    blurb:
      "Seasonal snow removal, walkway and sidewalk clearing, and ice-melting salt application.",
    detail:
      "When winter lands, the drive, walks and entry need to be clear before the day starts. We monitor storms, plow on a set trigger and apply ice melt where traction is genuinely needed — subject to service availability.",
    points: [
      "Driveway and parking-lot plowing",
      "Walkway and sidewalk clearing",
      "Ice-melting salt application",
      "Storm-triggered scheduling",
      "Commercial routes available",
    ],
    image: SERVICE_IMG.winter,
  },
];

export interface Plan {
  id: string;
  plate: string;
  name: string;
  short: string;
  audience: string;
  cta: string;
  included: string[];
  optional: string[];
}

export const PLANS: Plan[] = [
  {
    id: "essential",
    plate: "01",
    name: "Essential Care",
    short: "Essential",
    audience: "For homeowners who want dependable routine lawn maintenance.",
    cta: "Explore Essential Care",
    included: [
      "Routine lawn mowing",
      "Trimming around property edges",
      "Blowing clippings from walkways and driveways",
      "Consistent lawn maintenance scheduling",
      "Residential property care",
    ],
    optional: [
      "Spring & fall cleanup visits",
      "Bed edging refresh",
      "One-time shrub trimming",
    ],
  },
  {
    id: "complete",
    plate: "02",
    name: "Complete Property Care",
    short: "Complete",
    audience: "For homeowners who want a more comprehensive maintenance experience.",
    cta: "Explore Complete Care",
    included: [
      "Everything included in Essential Care",
      "Seasonal property cleanup",
      "Shrub and bush trimming",
      "Landscape bed maintenance",
      "Weed prevention and lawn care options",
      "Priority estimate requests",
    ],
    optional: [
      "Mulch installation & bed renovation",
      "River rock installation",
      "Core aeration & overseeding",
      "Gutter cleaning",
    ],
  },
  {
    id: "premium",
    plate: "03",
    name: "Premium Seasonal Care",
    short: "Premium",
    audience: "For customers who want broader property maintenance throughout the year.",
    cta: "Explore Premium Care",
    included: [
      "Comprehensive lawn maintenance",
      "Seasonal cleanup services",
      "Mulching and landscape bed maintenance",
      "Lawn fertilization and weed control options",
      "Gutter cleaning options",
      "Snow and ice management options, subject to service availability",
    ],
    optional: [
      "Landscape installation projects",
      "River rock & hardscape enhancements",
      "Shrub removal and bed redesign",
      "Commercial site scheduling",
    ],
  },
];

export const BILLING = [
  { id: "monthly", label: "Monthly", note: "Spreads recurring maintenance across the season." },
  { id: "seasonal", label: "Seasonal", note: "Aligned to the spring-through-fall service season." },
  { id: "custom", label: "Custom", note: "A schedule built around your property's actual needs." },
] as const;

export const SEASONS = [
  {
    id: "spring",
    name: "Spring",
    tagline: "Refresh & Renew",
    image: SERVICE_IMG.spring,
    services: ["Spring cleanup", "Bed preparation", "Mulching", "Core aeration and overseeding"],
  },
  {
    id: "summer",
    name: "Summer",
    tagline: "Maintain & Thrive",
    image: SERVICE_IMG.summer,
    services: ["Lawn mowing", "Trimming", "Fertilization", "Weed prevention"],
  },
  {
    id: "fall",
    name: "Fall",
    tagline: "Prepare & Protect",
    image: SERVICE_IMG.fall,
    services: ["Leaf cleanup", "Shrub trimming", "Gutter cleaning", "Landscape bed maintenance"],
  },
  {
    id: "winter",
    name: "Winter",
    tagline: "Clear & Care",
    image: SERVICE_IMG.winter,
    services: ["Snow plowing", "Walkway clearing", "Ice management"],
  },
];

export const GALLERY = [
  { id: 1, title: "Front entry bed refresh", cat: "Landscape Beds", image: SERVICE_IMG.trustMain, span: "tall" },
  { id: 2, title: "Stripe-cut turf, weekly route", cat: "Lawn Maintenance", image: SERVICE_IMG.summer, span: "wide" },
  { id: 3, title: "River rock foundation bed", cat: "Mulching & River Rock", image: SERVICE_IMG.workA, span: "wide" },
  { id: 4, title: "Spade-cut edge along the walk", cat: "Lawn Maintenance", image: SERVICE_IMG.trustA, span: "small" },
  { id: 5, title: "Mulch & shrub installation", cat: "Mulching & River Rock", image: SERVICE_IMG.trustB, span: "small" },
  { id: 6, title: "Fall leaf haul-off", cat: "Seasonal Cleanups", image: SERVICE_IMG.fall, span: "tall" },
  { id: 7, title: "Full property transformation", cat: "Property Transformations", image: SERVICE_IMG.hero, span: "wide" },
  { id: 8, title: "Spring bed preparation", cat: "Seasonal Cleanups", image: SERVICE_IMG.spring, span: "small" },
  { id: 9, title: "Entrance & walkway detail", cat: "Property Transformations", image: SERVICE_IMG.workB, span: "wide" },
  { id: 10, title: "Winter drive clearing", cat: "Seasonal Cleanups", image: SERVICE_IMG.winter, span: "small" },
];

export const GALLERY_CATS = [
  "All",
  "Lawn Maintenance",
  "Landscape Beds",
  "Mulching & River Rock",
  "Seasonal Cleanups",
  "Property Transformations",
];

export const TESTIMONIALS = [
  {
    quote:
      "They did an excellent job. Have lived this house for twenty two years and have had two others landscaping companies come in and 4 seasons did by far the best work.",
    name: "Ed Taylor",
  },
  {
    quote:
      "Fruchey's did all of my lawn mowing this Summer as well as Fall cleanup around my house. The entire crew was very professional and worked hard to make sure everything was done to my satisfaction.",
    name: "Marilynn H.",
  },
  {
    quote:
      "Always on schedule. Prompt to respond to questions. Very easy online invoices and payment. The mowing services were very well done and made our property look great.",
    name: "Aric H.",
  },
];

export const TOWNS = [
  { name: "Bluffton", x: 310, y: 221, hq: true },
  { name: "Columbus Grove", x: 140, y: 189 },
  { name: "Lima", x: 96, y: 372 },
  { name: "Beaverdam", x: 230, y: 284 },
  { name: "Cairo", x: 112, y: 300 },
  { name: "Ada", x: 380, y: 346 },
  { name: "Findlay", x: 546, y: 74 },
];

export const ESTIMATE_SERVICES = [
  "Lawn mowing",
  "Mulching",
  "River rock",
  "Aeration and overseeding",
  "Fertilization and weed prevention",
  "Gutter cleaning",
  "Spring and fall cleanup",
  "Bed edging",
  "Shrub trimming",
  "Snow removal",
  "Subscription maintenance plan",
  "Other",
];

export const MAINTENANCE_PREFS = [
  "One-time service",
  "Recurring maintenance",
  "Seasonal service",
  "Custom maintenance plan",
];

export const CONTACT = {
  phone: "419.905.6774",
  phoneHref: "tel:+14199056774",
  email: "frucheys4seasons@gmail.com",
  hours: [
    { day: "Monday – Friday", time: "8 AM – 6 PM" },
    { day: "Saturday – Sunday", time: "Closed" },
  ],
};

export const SECTIONS = [
  { id: "home", numeral: "I", label: "Home" },
  { id: "about", numeral: "II", label: "About" },
  { id: "plans", numeral: "III", label: "Plans" },
  { id: "services", numeral: "IV", label: "Services" },
  { id: "work", numeral: "V", label: "Work" },
  { id: "seasons", numeral: "VI", label: "Seasons" },
  { id: "testimonials", numeral: "VII", label: "Voices" },
  { id: "area", numeral: "VIII", label: "Area" },
  { id: "contact", numeral: "IX", label: "Estimate" },
];
