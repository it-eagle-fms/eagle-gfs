export type ServiceCategory = 'all' | 'mep' | 'interiors' | 'workspace';

export interface FacilityService {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  deliverables: string[];
  sla: string;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (12)' },
  { id: 'mep', label: 'Electrical, Plumbing & Sensors' },
  { id: 'interiors', label: 'Carpentry, Civil, Glass & Finishes' },
  { id: 'workspace', label: 'Chair Repair & Carpet Cleaning' },
];

export const FACILITY_SERVICES: FacilityService[] = [
  {
    id: 'electricals-electronics',
    title: 'Electrical Works',
    category: 'mep',
    categoryLabel: 'Electrical & Plumbing',
    shortDesc:
      'Keep your building powered safely with dependable panel servicing, commercial lighting care, wiring repairs, and timely fault resolution.',
    deliverables: [
      'Routine inspection and servicing for electrical panels and power distribution',
      'Repair and upgrade of office lights, switches, fans, and power outlets',
      'Prompt fault finding to prevent unexpected workplace power disruptions',
    ],
    sla: 'On-Call Dispatch',
  },
  {
    id: 'plumbing',
    title: 'Plumbing Works',
    category: 'mep',
    categoryLabel: 'Electrical & Plumbing',
    shortDesc:
      'Prevent water wastage and washroom downtime with reliable leak detection, pipe repairs, pump upkeep, and sanitary fixture servicing.',
    deliverables: [
      'Fast water leak resolution, pipeline repairs, and valve replacements',
      'Installation and maintenance of taps, flush systems, and water pumps',
      'Preventive drainage clearing to keep commercial restrooms running smoothly',
    ],
    sla: 'On-Call Dispatch',
  },
  {
    id: 'carpentry',
    title: 'Carpentry Works',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Maintain smooth daily workspace functionality with neat repairs and fitting for wooden doors, locks, cabinets, desks, and partitions.',
    deliverables: [
      'Precision door alignment, hinges, handles, locks, and hydraulic closers',
      'Workstation desk repairs, storage cabinets, shelving, and reception counters',
      'Clean wood restoration that extends the life of existing office furniture',
    ],
    sla: 'Scheduled Service',
  },
  {
    id: 'painting',
    title: 'Painting Works',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Refresh lobbies, offices, and industrial walls with clean surface preparation, even interior or exterior coatings, and weekend scheduling.',
    deliverables: [
      'Smooth interior and exterior painting for corridors, suites, and facades',
      'Wall crack filling, damp protection, putty leveling, and primer finishing',
      'Safety floor markings and off-hours execution with minimal workplace disruption',
    ],
    sla: 'Flexible Shift Hours',
  },
  {
    id: 'welding',
    title: 'Welding Works',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Restore strength and workplace safety through dependable on-site steel welding for gates, handrails, metal frames, and equipment stands.',
    deliverables: [
      'Clean structural steel joint and load-frame welding at your premises',
      'Reinforcement and repair of damaged gates, hinges, and safety railings',
      'Precision metal bracket and machinery base repairs carried out safely',
    ],
    sla: 'On-Site Support',
  },
  {
    id: 'fabrication',
    title: 'Fabrication Works',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Strengthen property security and storage efficiency with custom-built metal gates, staircase railings, window grilles, and steel racks.',
    deliverables: [
      'Custom mild-steel and stainless-steel gates, handrails, and safety grilles',
      'Made-to-measure AC stands, cable trays, metal frames, and storage racks',
      'Clean fitting with anti-rust finishing for long-lasting commercial durability',
    ],
    sla: 'Custom Fabrication',
  },
  {
    id: 'civil',
    title: 'Civil Maintenance',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Protect your building structure from wear and water seepage with reliable masonry, plastering, waterproofing, and ceiling repairs.',
    deliverables: [
      'Prompt masonry patching, smooth plastering, and partition wall upkeep',
      'Effective waterproofing for washrooms, terraces, and damp wall sections',
      'Neat false ceiling panel repairs and floor leveling across active sites',
    ],
    sla: 'Site Inspection',
  },
  {
    id: 'toughened-glass',
    title: 'Glass Installation & Repair',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Keep offices bright, modern, and secure with durable glass doors, cabin partitions, floor-spring alignment, and quick panel replacement.',
    deliverables: [
      'Architectural glass cabins and entry doors tailored for commercial suites',
      'Smooth adjustment and replacement of floor springs, handles, and locks',
      'Fast replacement of cracked panes to maintain workspace safety and appearance',
    ],
    sla: 'Custom Site Fitment',
  },
  {
    id: 'vinyl-film',
    title: 'Vinyl & Film Installation',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Add workspace privacy, reduce indoor heat glare, and refresh glass branding cleanly with neat frosted films and sun-control window tints.',
    deliverables: [
      'Clean frosted privacy films for conference rooms, cabins, and glass doors',
      'Heat-reducing solar window films that improve indoor comfort',
      'Crisp glass safety stripes and commercial wall vinyl applications',
    ],
    sla: 'Scheduled Service',
  },
  {
    id: 'carpet-chair-shampooing',
    title: 'Chair Repair & Carpet Cleaning',
    category: 'workspace',
    categoryLabel: 'Cleaning & Chair Care',
    shortDesc:
      'Extend furniture life and maintain hygienic workspaces with on-site office chair repairs alongside deep carpet and upholstery cleaning.',
    deliverables: [
      'On-site replacement of worn chair wheels, hydraulic cylinders, bases & armrests',
      'Deep shampoo extraction for office carpets, executive seating, and sofas',
      'Scheduled off-hours servicing so offices look fresh every Monday morning',
    ],
    sla: 'On-Site Servicing',
  },
  {
    id: 'tiles-marble-work',
    title: 'Tiles & Marble Works',
    category: 'interiors',
    categoryLabel: 'Building & Interiors',
    shortDesc:
      'Keep high-traffic floors and washroom walls clean, level, and trip-safe with accurate tile replacement, waterproof grouting, and stone polishing.',
    deliverables: [
      'Neat floor and wall tiling with uniform alignment for commercial spaces',
      'Seamless replacement of loose or cracked tiles with stain-resistant grouting',
      'Stone counter installation and gloss restoration polishing for lobbies',
    ],
    sla: 'Scheduled Service',
  },
  {
    id: 'urinal-water-tap-sensor-amc',
    title: 'Restroom Mirror & Sensor Care',
    category: 'mep',
    categoryLabel: 'Electrical & Plumbing',
    shortDesc:
      'Upgrade washroom hygiene and appearance through custom mirror installation and reliable maintenance for automated urinal and tap sensors.',
    deliverables: [
      'Clean mounting of plain and backlit washroom mirrors in custom sizes',
      'Preventive servicing and repair for automated urinal and water tap sensors',
      'Solenoid cleaning, battery/power checks, and dependable washroom AMCs',
    ],
    sla: 'Annual Maintenance Contract',
  },
];

export interface ProductSupplyCategory {
  id: string;
  title: string;
  tagline: string;
  items: string[];
}

export const PRODUCT_SUPPLY_CATEGORIES: ProductSupplyCategory[] = [
  {
    id: 'electricals-lightings',
    title: 'Electricals & Lighting',
    tagline:
      'Energy-efficient commercial LED fixtures, modular switches, cabling, and circuit protection from leading brands.',
    items: [
      'Commercial LED bulbs, tube lights, panel lights, and floodlights',
      'Modular switches, sockets, distribution boards, and MCB breakers',
      'Power cables, electrical conduits, junction boxes, and testers',
      'Dependable spares stocked for uninterrupted building electrical upkeep',
    ],
  },
  {
    id: 'plumbing-sanitaryware',
    title: 'Plumbing & Sanitaryware',
    tagline:
      'Durable piping, commercial taps, control valves, washroom fittings, and automated sensor spares.',
    items: [
      'CPVC, PVC, and GI pipes, elbows, tees, and heavy-duty valves',
      'Washbasin taps, mixers, health faucets, showers, and traps',
      'Touchless urinal sensors, tap sensor valves, and flush spares',
      'Washroom accessories, soap dispensers, holders, and floor drain covers',
    ],
  },
  {
    id: 'carpentry-tools',
    title: 'Carpentry & Tools',
    tagline:
      'Commercial plywood, door closers, hinges, locks, wood adhesives, and reliable carpentry hardware.',
    items: [
      'Commercial plywood, laminates, beadings, and wooden boards',
      'Hydraulic door closers, hinges, tower bolts, and cabinet locks',
      'Wood glues, fillers, screws, handles, and drawer channels',
      'Handsaws, chisels, clamps, and everyday wood repair tools',
    ],
  },
  {
    id: 'hardware-painting',
    title: 'Hardware & Painting',
    tagline:
      'Commercial interior and exterior wall paints, primers, fasteners, brackets, and weatherproof sealants.',
    items: [
      'Interior and exterior wall paints, primers, and wood coatings',
      'Paint brushes, rollers, masking tapes, trays, and thinners',
      'Bolts, nuts, wall anchors, shelf brackets, and heavy fasteners',
      'Silicone sealants, waterproofing compounds, and crack fillers',
    ],
  },
  {
    id: 'cutlery-crockeries',
    title: 'Cutlery & Crockeries',
    tagline:
      'Complete dining plates, glassware, cups, and stainless cutlery tailored for hotels, canteens, and offices.',
    items: [
      'Dinner plates, quarter plates, bowls, and serving platters',
      'Tea cups, saucers, coffee mugs, water glasses, and jugs',
      'Stainless-steel spoons, forks, knives, and serving utensils',
      'Durable sets suited for hotels, resorts, canteens, and corporate dining',
    ],
  },
  {
    id: 'housekeeping-materials',
    title: 'Housekeeping Materials',
    tagline:
      'Hospital-grade cleaning chemicals, washroom tissues, mops, bins, and hygiene consumables supplied on schedule.',
    items: [
      'Floor cleaners, glass cleaners, carpet shampoos, and disinfectants',
      'Washroom tissue rolls, paper towels, handwash, and air fresheners',
      'Mops, brooms, dusters, dustbins, and housekeeping trolleys',
      'Recurring bulk supply for hotels, offices, hospitals, and factories',
    ],
  },
  {
    id: 'office-equipments',
    title: 'Office Equipments',
    tagline:
      'Reliable workplace machines, washroom dispensers, vacuums, and replacement office chair parts.',
    items: [
      'Paper shredders, laminators, printers, and desk machines',
      'Office chair spare parts, wheels, armrests, and gas cylinders',
      'Automated hand dryers, air purifiers, and washroom dispensers',
      'Commercial vacuum cleaners and facility inspection equipment',
    ],
  },
  {
    id: 'stationery-materials',
    title: 'Stationery Materials',
    tagline:
      'Consolidated monthly supply of copier paper, box files, folders, markers, and everyday desk essentials.',
    items: [
      'A4/A3 printing paper, notebooks, registers, and sticky notes',
      'Box files, document folders, binders, markers, and pens',
      'Printer cartridges, envelopes, packing tape, and desk organizers',
      'Scheduled bulk delivery for offices, institutions, and enterprises',
    ],
  },
  {
    id: 'pantry-materials',
    title: 'Pantry Materials',
    tagline:
      'Bulk workplace tea and coffee mixes, paper cups, napkins, and breakroom replenishment items.',
    items: [
      'Tea bags, coffee premixes, sugar sachets, creamer, and milk powders',
      'Paper cups, wooden stirrers, paper napkins, and serving trays',
      'Bottled water, disposable plates, tissues, and pantry wraps',
      'Dependable pantry restocking for corporate offices, hotels, and campuses',
    ],
  },
  {
    id: 'electronics-materials',
    title: 'Electronics Materials',
    tagline:
      'Surge protectors, office cabling, adapters, batteries, and everyday meeting-room electronics accessories.',
    items: [
      'Surge-protected extension boards, power adapters, and converters',
      'HDMI, LAN, USB, and power cables for offices and meeting rooms',
      'AA/AAA batteries, UPS batteries, emergency lights, and chargers',
      'Timers, sensors, power strips, and conference room display accessories',
    ],
  },
  {
    id: 'tools-equipment',
    title: 'Tools & Equipment',
    tagline:
      'Heavy-duty hand tools, power drills, aluminum ladders, testing meters, and certified workplace safety gear.',
    items: [
      'Drills, grinders, screwdrivers, wrenches, and complete tool kits',
      'Aluminum step ladders, extension ladders, and work platforms',
      'Multimeters, measuring tapes, spirit levels, and testers',
      'Safety helmets, gloves, goggles, high-visibility vests, and boots',
    ],
  },
];
