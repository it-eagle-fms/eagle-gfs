import { createContext, useContext } from 'react';
import { BLOG_ARTICLES, type BlogArticle } from '@/constants/blogData';
import {
  DEFAULT_SITE_PHOTOS,
  resolveBuiltInAssetUrl,
} from '@/constants/defaultSitePhotos';
import { MATERIAL_SINGLE_SHOWCASE_MAP } from '@/constants/materialShowcaseDefaults';
import {
  FACILITY_SERVICES,
  PRODUCT_SUPPLY_CATEGORIES,
  type FacilityService,
  type ProductSupplyCategory,
} from '@/constants/servicesData';
import { siteConfig } from '@/constants/siteConfig';
import { FACILITY_FAQS, WHY_CHOOSE_US } from '@/features/home/homeData';

export interface WhyChoosePoint {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  title: string;
  content: string;
}

export interface BlogCopyContent {
  badge: string;
  title: string;
  highlightedTitle: string;
  subtitle: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
}

export interface AmcPillarContent {
  number: string;
  collapsedLabel: string;
  title: string;
  subtitle: string;
  description: string;
  elaboration: string;
  scheduleLabel: string;
  responseLabel: string;
  scope: string[];
  benefit: string;
}

export interface EditableStat {
  id: string;
  target: number;
  startFrom: number;
  suffix: string;
  label: string;
}

export interface BrandContent {
  name: string;
  tagline: string;
  legalName: string;
  footerDescription: string;
}

export interface HomeCopyContent {
  introEyebrow: string;
  introHeading: string;
  introHighlightedHeading: string;
  introParagraph: string;
  servicesEyebrow: string;
  servicesTitle: string;
  servicesHighlightedTitle: string;
  servicesSubtitle: string;
  whyEyebrow: string;
  whyTitle: string;
  whySubtitle: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

export interface PagesCopyContent {
  aboutTitle: string;
  aboutHighlightedTitle: string;
  aboutSubtitle: string;
  servicesTitle: string;
  servicesHighlightedTitle: string;
  servicesTitleSuffix: string;
  servicesSubtitle: string;
  productsTitle: string;
  productsHighlightedTitle: string;
  productsTitleSuffix: string;
  productsSubtitle: string;
  coverageTitle: string;
  coverageHighlightedTitle: string;
  coverageSubtitle: string;
  contactTitle: string;
  contactHighlightedTitle: string;
  contactTitleSuffix: string;
  contactSubtitle: string;
}

export interface MdSectionContent {
  name: string;
  role: string;
  quoteParagraphs: string[];
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  photo: string;
  phone?: string;
  email?: string;
  bio?: string;
  keyPoints?: string[];
}

export interface TeamSectionContent {
  eyebrow: string;
  heading: string;
  members: TeamMemberItem[];
}

export interface SitePhotosContent {
  brandLogo: string;
  mdPortrait: string;
  aboutBoardroom: string;
  coverageCampus: string;
  heroSlides: string[];
  heroPanelPhotos: {
    about: string[];
    services: string[];
    products: string[];
    contact: string[];
  };
  services: Record<string, string>;
  products: Record<string, string>;
  materialShowcases: Record<string, string>;
  electricalGallery: string[];
}

export interface SiteContentState {
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: string;
  hours: string;
  brand: BrandContent;
  homeCopy: HomeCopyContent;
  pagesCopy: PagesCopyContent;
  mdSection: MdSectionContent;
  teamSection: TeamSectionContent;
  photos: SitePhotosContent;
  services: FacilityService[];
  products: ProductSupplyCategory[];
  stats: EditableStat[];
  whyChoosePoints: WhyChoosePoint[];
  faqs: FaqItem[];
  blogCopy: BlogCopyContent;
  blogArticles: BlogArticle[];
  amcPillars: AmcPillarContent[];
}

export const DEFAULT_SITE_CONTENT: SiteContentState = {
  heroTitleLine1: 'Complete Facility Care & Commercial Supply Solutions',
  heroTitleLine2: 'for Modern Workspaces',
  heroSubtitle:
    'Eagle GFS — Global Facility Solution Pvt. Ltd. delivers dependable facility care, Annual Maintenance Contract (AMC) services, and commercial material supply across 11 categories for offices, hotels, factories, and institutions.',
  phone: siteConfig.phone,
  phoneHref: siteConfig.phoneHref,
  email: siteConfig.email,
  address: siteConfig.address,
  hours: siteConfig.hours,
  brand: {
    name: siteConfig.name,
    tagline: siteConfig.tagline,
    legalName: siteConfig.legalName,
    footerDescription: siteConfig.description,
  },
  homeCopy: {
    introEyebrow: 'Who We Are · Eagle GFS',
    introHeading: 'ORGANIZED FACILITY CARE &',
    introHighlightedHeading: 'DEPENDABLE SUPPLY',
    introParagraph:
      'Founded in 2018 in Wilson Garden, Bengaluru, Eagle GFS — Global Facility Solution Pvt. Ltd. supports modern workplaces with single-vendor facility care across 12 maintenance trades, structured Annual Maintenance Contract (AMC) programs, and bulk commercial material supply spanning 11 product categories.',
    servicesEyebrow: 'Featured Services',
    servicesTitle: 'Integrated Facility Maintenance',
    servicesHighlightedTitle: 'Across Core Trades',
    servicesSubtitle: '',
    whyEyebrow: 'Why Choose Us',
    whyTitle: 'Built Around Execution Discipline & Accountability',
    whySubtitle:
      'Why operations and procurement managers standardize on Eagle GFS across properties.',
    ctaEyebrow: 'Ready to Start',
    ctaTitle: 'Plan Preventive Maintenance or Bulk Supply Across Your Sites',
    ctaSubtitle:
      'Explore our AMC services across 20+ cities or reach our Bengaluru desk directly to arrange a complimentary walkthrough.',
  },
  pagesCopy: {
    aboutTitle: 'YOUR SINGLE-SOURCE PARTNER FOR',
    aboutHighlightedTitle: 'WORKPLACE RELIABILITY',
    aboutSubtitle:
      'Headquartered in Wilson Garden, Bengaluru since 2018, Eagle GFS — Global Facility Solution Pvt. Ltd. helps hospitality, corporate, and industrial properties keep daily operations seamless across 20+ cities.',
    servicesTitle: 'Specialized',
    servicesHighlightedTitle: 'Building Care',
    servicesTitleSuffix: '& AMC Trades',
    servicesSubtitle:
      'Scheduled preventive maintenance and responsive repairs for corporate towers, hotels, factories, hospitals, and retail centers—keeping your premises safe and well presented with single-vendor ease.',
    productsTitle: 'Quality',
    productsHighlightedTitle: 'Materials',
    productsTitleSuffix: 'for Your Business',
    productsSubtitle:
      'Through Eagle GFS — Global Facility Solution Pvt. Ltd., we supply genuine electricals, plumbing spares, hardware, housekeeping consumables, office stationery, pantry items, and safety equipment across 80+ partner brands.',
    coverageTitle: 'Annual Maintenance',
    coverageHighlightedTitle: 'Contracts',
    coverageSubtitle: '',
    contactTitle: 'Contact Our',
    contactHighlightedTitle: 'Facility & Supply',
    contactTitleSuffix: 'Team',
    contactSubtitle:
      'Connect with our Wilson Garden, Bengaluru office to schedule a complimentary site inspection, discuss an Annual Maintenance Contract, or request wholesale pricing for your corporate office, hotel, hospital, or factory.',
  },
  mdSection: {
    name: 'M.S. Lingam',
    role: 'Founder · Managing Director',
    quoteParagraphs: [
      "I take pride in delivering reliable facility services and high-quality material supply tailored to our clients' needs.",
      'Our commitment to excellence, trusted brands, and efficient solutions ensures smooth and hassle-free operations for every business we serve.',
      'We strive to build long-term relationships by consistently providing value, quality, and dependable support.',
    ],
  },
  teamSection: {
    eyebrow: 'Members',
    heading: 'Our Dedicated Team For Your Service',
    members: [
      {
        id: 'megha',
        name: 'Megha',
        role: 'INTERNAL AUDIT',
        photo: DEFAULT_SITE_PHOTOS.teamMegha,
        phone: '+91 96861 24289',
        email: 'internalaudit@eaglegroupsindia.com',
      },
      {
        id: 'rakshitha',
        name: 'Murugan N',
        role: 'GENERAL MANAGER',
        photo: DEFAULT_SITE_PHOTOS.teamMurugan,
        phone: '+91 80504 29402',
        email: 'murugan@eaglegroupsindia.com',
      },
      {
        id: 'bindu',
        name: 'Bindu',
        role: 'PROCUREMENT MANAGER',
        photo: DEFAULT_SITE_PHOTOS.teamBindu,
        phone: '+91 96861 24289',
        email: 'bindu@eaglegroupsindia.com',
      },
      {
        id: 'vijesh',
        name: 'Vijesh',
        role: 'SUPPLY CHAIN MANAGER',
        photo: DEFAULT_SITE_PHOTOS.teamVijesh,
        phone: '+91 90350 69019',
        email: 'vijesh@eaglegroupsindia.com',
      },
      {
        id: 'member-6',
        name: 'Mary Magdalene',
        role: 'Sr.MANAGER,BDM&CRM',
        photo: DEFAULT_SITE_PHOTOS.teamMary,
        phone: '+91 80504 28890',
        email: 'bdm@eaglegroupsindia.com',
      },
      {
        id: 'member-5',
        name: 'Sanker',
        role: 'ASSISTANT SUPPLY CHAIN MANAGER',
        photo: DEFAULT_SITE_PHOTOS.teamSankar,
        phone: '+91 90350 69015',
        email: 'sales@eaglegroupsindia.com',
      },
    ],
  },
  photos: {
    brandLogo: DEFAULT_SITE_PHOTOS.brandLogo,
    mdPortrait: DEFAULT_SITE_PHOTOS.mdPortrait,
    aboutBoardroom: DEFAULT_SITE_PHOTOS.aboutBoardroom,
    coverageCampus: DEFAULT_SITE_PHOTOS.coverageCampus,
    heroSlides: [...DEFAULT_SITE_PHOTOS.heroSlides],
    heroPanelPhotos: {
      about: [...DEFAULT_SITE_PHOTOS.heroPanelPhotos.about],
      services: [...DEFAULT_SITE_PHOTOS.heroPanelPhotos.services],
      products: [...DEFAULT_SITE_PHOTOS.heroPanelPhotos.products],
      contact: [...DEFAULT_SITE_PHOTOS.heroPanelPhotos.contact],
    },
    services: { ...DEFAULT_SITE_PHOTOS.services },
    products: { ...DEFAULT_SITE_PHOTOS.products },
    materialShowcases: Object.fromEntries(
      Object.entries(MATERIAL_SINGLE_SHOWCASE_MAP).map(([id, slide]) => [id, slide.src]),
    ),
    electricalGallery: [...DEFAULT_SITE_PHOTOS.electricalGallery],
  },
  services: FACILITY_SERVICES,
  products: PRODUCT_SUPPLY_CATEGORIES,
  stats: [
    { id: 'established', target: 2021, startFrom: 1998, suffix: '', label: 'Established' },
    { id: 'trades', target: 12, startFrom: 0, suffix: '', label: 'Service Trades' },
    { id: 'clients', target: 100, startFrom: 0, suffix: '+', label: 'Clients Served' },
    { id: 'cities', target: 20, startFrom: 0, suffix: '+', label: 'Cities Reached' },
  ],
  whyChoosePoints: WHY_CHOOSE_US.map((item) => ({ ...item })),
  faqs: FACILITY_FAQS.map((item) => ({ ...item })),
  blogCopy: {
    badge: 'Facility Management & Procurement Guides',
    title: 'Practical Insights on',
    highlightedTitle: 'Facility Care & Supply',
    subtitle:
      'Actionable guides for operations leaders, facility managers, and procurement teams on building maintenance, AMC planning, workplace hygiene, and commercial supply reliability.',
    sectionEyebrow: 'Knowledge Base',
    sectionTitle: 'Latest Facility Care & AMC Articles',
    sectionSubtitle:
      'Clear, grounded guidance built from everyday multi-trade maintenance and commercial procurement.',
  },
  blogArticles: BLOG_ARTICLES.map((article) => ({
    ...article,
    keywords: [...article.keywords],
    sections: article.sections.map((sec) => ({
      ...sec,
      paragraphs: [...sec.paragraphs],
      bullets: sec.bullets ? [...sec.bullets] : undefined,
    })),
    relatedLinks: article.relatedLinks.map((lnk) => ({ ...lnk })),
  })),
  amcPillars: [
    {
      number: '01',
      collapsedLabel: 'HVAC',
      title: 'HVAC',
      subtitle: 'Heating, Ventilation & Commercial Air Conditioning AMC',
      description:
        'Upgrading to high-efficiency systems, carbon footprint reduction and smart building integration.',
      elaboration:
        'Eagle GFS — Global Facility Solution Pvt. Ltd. maintains commercial chillers, VRV/VRF units, split/cassette AC networks, AHUs, FCUs, and fresh-air ventilation across corporate offices, factories, and hospitality sites. Our preventive visits balance cooling output, eliminate airflow blockages, and catch compressor or electrical faults before peak summer loads cause shutdowns.',
      scheduleLabel: 'Monthly Preventive Check + Quarterly Deep Wash',
      responseLabel: 'Same-Day Priority Dispatch in Bengaluru',
      scope: [
        'Scheduled preventive maintenance',
        'Filter, coil & duct cleaning',
        'Refrigerant & pressure checks',
        'Energy-performance audits',
      ],
      benefit: 'Benefit: Lower energy bills and longer equipment life.',
    },
    {
      number: '02',
      collapsedLabel: 'Inverter & UPS',
      title: 'Inverter & UPS Services',
      subtitle: 'Online UPS, Static Inverters & Battery Bank Care AMC',
      description:
        'Instant backup power with zero or near-zero downtime. Protects sensitive electronics.',
      elaboration:
        'Critical workstations, medical bays, CCTV/access controls, and server racks cannot tolerate millisecond voltage drops or dead battery banks. Under our Inverter & UPS AMC, qualified technicians inspect rectifier/inverter stages, equalize DC bus voltages, clean battery terminals, and spot weak cells early so changeover stays seamless during grid outages.',
      scheduleLabel: 'Bi-Monthly Health Audit + Quarterly Load Test',
      responseLabel: 'Rapid Critical Power Support (9:30 AM – 6:30 PM)',
      scope: [
        'Battery health & capacity testing',
        'Load & backup-time testing',
        'Inverter / charger inspection',
        'Settings & alarm checks',
      ],
      benefit: 'Benefit: Uninterrupted power for critical systems.',
    },
    {
      number: '03',
      collapsedLabel: 'Fire Alarm',
      title: 'FAS – Fire Alarm Systems',
      subtitle: 'Addressable & Conventional Fire Detection Compliance AMC',
      description:
        'Service agreement to inspect, test and maintain fire detection and warning equipment.',
      elaboration:
        'Fire alarm panels, smoke/heat sensors, manual call points (MCPs), and hooters must work accurately every single day to safeguard lives and pass statutory safety audits. Eagle GFS performs systematic loop diagnostics, optical chamber cleaning, standby battery checks, and zone drill simulations with documented test logs for your safety team.',
      scheduleLabel: 'Monthly Loop Check + Quarterly Zone Simulation',
      responseLabel: 'Immediate Fault Clearing & Audit-Ready Logs',
      scope: [
        'Detector & sounder testing',
        'Control panel inspection',
        'Battery & wiring checks',
        'Zone-wise functional tests',
      ],
      benefit: 'Benefit: Reliable early warning and safer premises.',
    },
    {
      number: '04',
      collapsedLabel: 'Diesel Gen.',
      title: 'DG – Diesel Generators',
      subtitle: 'Standby DG Set Preventive Care, B-Check & AMF Support AMC',
      description:
        'Regular inspection, maintenance and repair of diesel generators over a set period.',
      elaboration:
        'Your diesel generator is the final safeguard during prolonged grid blackouts. Eagle GFS provides disciplined A-Check and B-Check preventive care covering lube oil, fuel filtration, radiator coolant health, cranking batteries, belts, and AMF auto-changeover panels so your DG set starts on the first crank and holds stable frequency under load.',
      scheduleLabel: 'Monthly No-Load / On-Load Check + Periodic B-Check',
      responseLabel: 'Priority Breakdown Support & Spares Supply',
      scope: [
        'Oil, filter & coolant service',
        'Fuel system checks',
        'Battery & starter testing',
        'Periodic load-run tests',
      ],
      benefit: 'Benefit: Dependable standby power when the grid fails.',
    },
    {
      number: '05',
      collapsedLabel: 'Electrical Panels',
      title: 'Electrical Panels',
      subtitle: 'LT Panels, PCC, MCC, APFC & Distribution Board Safety AMC',
      description:
        'Distributes and controls power supply to electrical equipment safely and reliably.',
      elaboration:
        'Overheating busbars, loose lugs, worn contactors, and degraded APFC capacitors inside LT panels silently cause phase failures and fire hazards. Eagle GFS engineers execute structured shut-down and live thermal inspections—retorquing busbar joints, testing ACB/MCCB trips, checking earth pit resistance, and balancing phase loads cleanly.',
      scheduleLabel: 'Monthly Thermal / Load Audit + Quarterly Panel Service',
      responseLabel: 'LOTO-Compliant Certified Electrical Team',
      scope: [
        'Heat & load checks',
        'Breaker & contactor testing',
        'Terminal tightening & cleaning',
        'Earthing & insulation checks',
      ],
      benefit: 'Benefit: Safe, stable power distribution.',
    },
  ],
};

export function mergeSiteContentWithDefaults(
  parsed: Partial<SiteContentState>,
): SiteContentState {
  const photos = parsed.photos;
  const heroPanelPhotos = photos?.heroPanelPhotos;

  return {
    ...DEFAULT_SITE_CONTENT,
    ...parsed,
    brand: {
      ...DEFAULT_SITE_CONTENT.brand,
      ...(parsed.brand ?? {}),
    },
    homeCopy: {
      ...DEFAULT_SITE_CONTENT.homeCopy,
      ...(parsed.homeCopy ?? {}),
    },
    pagesCopy: {
      ...DEFAULT_SITE_CONTENT.pagesCopy,
      ...(parsed.pagesCopy ?? {}),
    },
    mdSection: {
      ...DEFAULT_SITE_CONTENT.mdSection,
      ...(parsed.mdSection ?? {}),
      quoteParagraphs:
        Array.isArray(parsed.mdSection?.quoteParagraphs) &&
          parsed.mdSection.quoteParagraphs.length > 0
          ? parsed.mdSection.quoteParagraphs
          : DEFAULT_SITE_CONTENT.mdSection.quoteParagraphs,
    },
    teamSection: {
      ...DEFAULT_SITE_CONTENT.teamSection,
      ...(parsed.teamSection ?? {}),
      members:
        Array.isArray(parsed.teamSection?.members) && parsed.teamSection.members.length > 0
          ? parsed.teamSection.members.map((m) => {
              const fallback = DEFAULT_SITE_CONTENT.teamSection.members.find(
                (d) =>
                  d.id === m.id ||
                  d.name.trim().toLowerCase() === m.name.trim().toLowerCase(),
              );
              return {
                ...m,
                photo: resolveBuiltInAssetUrl(m.photo),
                phone: m.phone?.trim() || fallback?.phone || '',
                email: m.email?.trim() || fallback?.email || '',
              };
            })
          : DEFAULT_SITE_CONTENT.teamSection.members,
    },
    photos: {
      ...DEFAULT_SITE_CONTENT.photos,
      ...(photos ?? {}),
      brandLogo: resolveBuiltInAssetUrl(
        photos?.brandLogo ?? DEFAULT_SITE_CONTENT.photos.brandLogo,
      ),
      mdPortrait: resolveBuiltInAssetUrl(
        photos?.mdPortrait ?? DEFAULT_SITE_CONTENT.photos.mdPortrait,
      ),
      aboutBoardroom: resolveBuiltInAssetUrl(
        photos?.aboutBoardroom ?? DEFAULT_SITE_CONTENT.photos.aboutBoardroom,
      ),
      coverageCampus: resolveBuiltInAssetUrl(
        photos?.coverageCampus ?? DEFAULT_SITE_CONTENT.photos.coverageCampus,
      ),
      heroSlides:
        Array.isArray(photos?.heroSlides) && photos.heroSlides.length > 0
          ? photos.heroSlides.map((url) => resolveBuiltInAssetUrl(url))
          : DEFAULT_SITE_CONTENT.photos.heroSlides,
      heroPanelPhotos: {
        about:
          Array.isArray(heroPanelPhotos?.about) && heroPanelPhotos.about.length > 0
            ? heroPanelPhotos.about.map((url) => resolveBuiltInAssetUrl(url))
            : DEFAULT_SITE_CONTENT.photos.heroPanelPhotos.about,
        services:
          Array.isArray(heroPanelPhotos?.services) && heroPanelPhotos.services.length > 0
            ? heroPanelPhotos.services.map((url) => resolveBuiltInAssetUrl(url))
            : DEFAULT_SITE_CONTENT.photos.heroPanelPhotos.services,
        products:
          Array.isArray(heroPanelPhotos?.products) && heroPanelPhotos.products.length > 0
            ? heroPanelPhotos.products.map((url) => resolveBuiltInAssetUrl(url))
            : DEFAULT_SITE_CONTENT.photos.heroPanelPhotos.products,
        contact:
          Array.isArray(heroPanelPhotos?.contact) && heroPanelPhotos.contact.length > 0
            ? heroPanelPhotos.contact.map((url) => resolveBuiltInAssetUrl(url))
            : DEFAULT_SITE_CONTENT.photos.heroPanelPhotos.contact,
      },
      services: Object.fromEntries(
        Object.entries({
          ...DEFAULT_SITE_CONTENT.photos.services,
          ...(photos?.services ?? {}),
        }).map(([k, url]) => [k, resolveBuiltInAssetUrl(url)]),
      ),
      products: Object.fromEntries(
        Object.entries({
          ...DEFAULT_SITE_CONTENT.photos.products,
          ...(photos?.products ?? {}),
        }).map(([k, url]) => [k, resolveBuiltInAssetUrl(url)]),
      ),
      materialShowcases: Object.fromEntries(
        Object.entries({
          ...DEFAULT_SITE_CONTENT.photos.materialShowcases,
          ...(photos?.materialShowcases ?? {}),
        }).map(([k, url]) => [k, resolveBuiltInAssetUrl(url)]),
      ),
      electricalGallery:
        Array.isArray(photos?.electricalGallery) && photos.electricalGallery.length > 0
          ? photos.electricalGallery.map((url) => resolveBuiltInAssetUrl(url))
          : DEFAULT_SITE_CONTENT.photos.electricalGallery,
    },
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : DEFAULT_SITE_CONTENT.services,
    products:
      Array.isArray(parsed.products) && parsed.products.length > 0
        ? parsed.products
        : DEFAULT_SITE_CONTENT.products,
    stats:
      Array.isArray(parsed.stats) && parsed.stats.length > 0
        ? parsed.stats
        : DEFAULT_SITE_CONTENT.stats,
    whyChoosePoints:
      Array.isArray(parsed.whyChoosePoints) && parsed.whyChoosePoints.length > 0
        ? parsed.whyChoosePoints
        : DEFAULT_SITE_CONTENT.whyChoosePoints,
    faqs:
      Array.isArray(parsed.faqs) && parsed.faqs.length > 0
        ? parsed.faqs
        : DEFAULT_SITE_CONTENT.faqs,
    blogCopy: {
      ...DEFAULT_SITE_CONTENT.blogCopy,
      ...(parsed.blogCopy ?? {}),
    },
    blogArticles:
      Array.isArray(parsed.blogArticles) && parsed.blogArticles.length > 0
        ? parsed.blogArticles
        : DEFAULT_SITE_CONTENT.blogArticles,
    amcPillars:
      Array.isArray(parsed.amcPillars) && parsed.amcPillars.length > 0
        ? parsed.amcPillars
        : DEFAULT_SITE_CONTENT.amcPillars,
  };
}

export type AdminHistoryAction = 'save' | 'import' | 'restore' | 'reset';

export interface AdminFieldDiff {
  category: string;
  label: string;
  before: string;
  after: string;
  isPhoto?: boolean;
  beforePhoto?: string;
  afterPhoto?: string;
}

export interface AdminHistoryEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: AdminHistoryAction;
  summary: string;
  changedFields: string[];
  diffs: AdminFieldDiff[];
  previousSnapshot?: SiteContentState;
  snapshot: SiteContentState;
}

export interface ContentUpdateMeta {
  actor?: string;
  action?: AdminHistoryAction;
  customSummary?: string;
}

export interface ContentSaveResult {
  ok: boolean;
  synced: boolean;
  error?: string;
}

export interface SiteContentContextValue {
  content: SiteContentState;
  hasCustomEdits: boolean;
  history: AdminHistoryEntry[];
  updateContent: (
    partial: Partial<SiteContentState>,
    meta?: ContentUpdateMeta,
  ) => Promise<ContentSaveResult>;
  restoreHistoryEntry: (entryId: string, actor?: string) => AdminHistoryEntry | null;
  clearHistory: () => void;
  refreshServerHistory: () => Promise<void>;
  resetToDefaults: (actor?: string) => Promise<ContentSaveResult>;
}

export const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  hasCustomEdits: false,
  history: [],
  updateContent: async () => ({ ok: false, synced: false }),
  restoreHistoryEntry: () => null,
  clearHistory: () => undefined,
  refreshServerHistory: async () => undefined,
  resetToDefaults: async () => ({ ok: false, synced: false }),
});

export function useSiteContent() {
  return useContext(SiteContentContext);
}
