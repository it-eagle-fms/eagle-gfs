export interface ServiceFaqItem {
  id: string;
  title: string;
  content: string;
}

export interface ServiceDetailSupplement {
  seoTitle: string;
  seoDescription: string;
  h1Heading: string;
  imageAlt: string;
  overview: string;
  benefits: string[];
  idealProperties: string[];
  processHighlights: string[];
  faqs: ServiceFaqItem[];
  relatedIds: string[];
}

export const SERVICE_DETAIL_SUPPLEMENT: Record<string, ServiceDetailSupplement> = {
  'electricals-electronics': {
    seoTitle: 'Office Electrician & Electrical AMC Bangalore | Eagle GFS',
    seoDescription:
      'Hire a commercial office electrician in Bangalore for LED lighting repair, distribution panel servicing, and ongoing electrical maintenance contracts.',
    h1Heading: 'Commercial Electrical Works & Building Power Maintenance',
    imageAlt:
      'Eagle GFS office electrician servicing commercial distribution panels and LED lighting in Bangalore',
    overview:
      'Flickering ceiling lights, overloaded workstation sockets, or warm MCB panels need trained attention inside an active office. Eagle GFS — Global Facility Solution Pvt. Ltd. sends commercial electricians across Bengaluru to handle office lighting repairs, wiring faults, panel servicing, and ongoing electrical maintenance contracts.',
    benefits: [
      'Minimized risk of unplanned power trips across workspaces and server rooms',
      'Clean load balancing, MCB inspection, and orderly panel labeling',
      'Matched supply spares coordinated alongside technician dispatch',
    ],
    idealProperties: [
      'Corporate Offices & IT Parks',
      'Hotels & Hospitality Suites',
      'Manufacturing Plants & Factories',
      'Commercial Complexes & Malls',
    ],
    processHighlights: [
      'Circuit & distribution board safety audit prior to repair',
      'Insulated diagnostics with clear fault summary for facility heads',
      'Post-work testing of lighting, switches, and critical points',
    ],
    faqs: [
      {
        id: 'elec-amc',
        title: 'Do you cover electrical panel servicing under an Annual Maintenance Contract?',
        content:
          'Yes. Eagle GFS offers scheduled preventive maintenance and Annual Maintenance Contract (AMC) plans covering panel inspection, terminal tightening, load monitoring, and lighting repairs.',
      },
      {
        id: 'elec-spares',
        title: 'Can Eagle GFS supply replacement MCBs, switches, and LED fixtures?',
        content:
          'Yes. Our Electricals & Lighting supply desk coordinates genuine commercial switches, breakers, cables, and LED fixtures alongside technician visits.',
      },
    ],
    relatedIds: ['plumbing', 'urinal-water-tap-sensor-amc', 'civil'],
  },
  plumbing: {
    seoTitle: 'Commercial Plumber & Leak Repair Bangalore | Eagle GFS',
    seoDescription:
      'Hire a commercial plumber in Bangalore for office washroom leakage repair, pipeline maintenance, valve replacement, and blockage clearing by Eagle GFS.',
    h1Heading: 'Commercial Plumbing Works & Washroom Maintenance Solutions',
    imageAlt:
      'Commercial plumber in Bangalore inspecting office pipelines, control valves, and washroom fixtures',
    overview:
      'Hidden pipe seepage, running flush valves, and blocked pantry drains disrupt offices quickly and waste water. Our commercial plumbers in Bangalore inspect and repair CPVC, PVC, and GI pipelines, control valves, booster pumps, and office washroom leakage without disrupting surrounding work floors.',
    benefits: [
      'Prevents hidden water seepage, utility waste, and washroom downtime',
      'Covers heavy-duty CPVC/PVC/GI joints, pressure valves, and sump lines',
      'Preventive drainage clearing scheduled around shift timings',
    ],
    idealProperties: [
      'Hotels, Resorts & Kitchens',
      'Hospitals & Healthcare Campuses',
      'Multi-Floor Corporate Towers',
      'Educational Institutions',
    ],
    processHighlights: [
      'Thorough leak source tracing across restrooms and utility shafts',
      'Prompt washer, trap, mixer, and valve replacement with durable fittings',
      'Pressure test verification and clean area handover',
    ],
    faqs: [
      {
        id: 'plumb-urgent',
        title: 'How do you handle active pipeline leaks in occupied buildings?',
        content:
          'Our technicians isolate the affected zone cleanly, trace the leak source across supply lines or traps, replace worn valves or fittings, and test pressure before reopening.',
      },
      {
        id: 'plumb-spares',
        title: 'Are commercial plumbing fittings and taps supplied by Eagle GFS?',
        content:
          'Yes. Through our Plumbing & Sanitaryware supply category, we provide pipes, valves, traps, commercial taps, and sensor spares directly.',
      },
    ],
    relatedIds: ['urinal-water-tap-sensor-amc', 'tiles-marble-work', 'electricals-electronics'],
  },
  carpentry: {
    seoTitle: 'Office Carpentry & Furniture Repair Bangalore | Eagle GFS',
    seoDescription:
      'Reliable office carpentry work in Bangalore for workstation repairs, door alignment, hydraulic closers, cabinet locks, and partitions by Eagle GFS.',
    h1Heading: 'Commercial Carpentry Works & Workspace Fixture Repairs',
    imageAlt:
      'Office carpenter in Bangalore aligning wooden cabin doors, hydraulic closers, and workstation furniture',
    overview:
      'Loose workstation drawers, misaligned cabin doors, and broken hydraulic closers affect daily office security and noise levels. Eagle GFS handles commercial office carpentry in Bangalore—adjusting wooden doors, replacing hinges and locks, repairing reception counters, and restoring modular office furniture neatly on site.',
    benefits: [
      'Extends usable life of cabin doors, modular desks, and reception counters',
      'Smooth floor-spring and hydraulic closer performance for high-traffic entries',
      'Low-noise repair planning inside operational office bays',
    ],
    idealProperties: [
      'IT Companies & Corporate Cabins',
      'Hotels & Executive Lounges',
      'Schools, Colleges & Institutions',
      'Commercial Retail Suites',
    ],
    processHighlights: [
      'Hardware inspection for hinges, tower bolts, locks, and channels',
      'Trimming, alignment, and sturdy fastening using matched ply and hardware',
      'Dust-free finishing and hardware smooth-motion check',
    ],
    faqs: [
      {
        id: 'carp-hours',
        title: 'Can workstation and cabin door repairs be scheduled outside office hours?',
        content:
          'Yes. We plan noisy or high-traffic door adjustments during early mornings, evenings, or weekends so staff experience minimal disruption.',
      },
      {
        id: 'carp-hardware',
        title: 'Do you bring replacement door closers, hinges, and cabinet locks?',
        content:
          'Yes. Our Carpentry & Tools supply division stocks compatible hydraulic closers, hinges, locks, channels, and adhesives.',
      },
    ],
    relatedIds: ['toughened-glass', 'painting', 'carpet-chair-shampooing'],
  },
  painting: {
    seoTitle: 'Commercial Painting Contractors Bangalore | Eagle GFS',
    seoDescription:
      'Hire commercial painting contractors in Bangalore to repaint offices, corridors, and factory safety zones cleanly on weekends. Call Eagle GFS +91 95389 98799.',
    h1Heading: 'Commercial Painting Works & Workplace Wall Refurbishment',
    imageAlt:
      'Commercial painting contractors applying smooth interior wall finishes in a Bangalore office corridor',
    overview:
      'Scuffed corridors, faded reception walls, and damp ceiling patches make even a tidy workplace feel worn. Eagle GFS works with commercial painting contractors across Bangalore to repaint offices cleanly with crack filling, putty leveling, low-odour interior emulsions, and weekend or off-hours execution.',
    benefits: [
      'Protected flooring and furniture masking prior to surface prep',
      'Moisture-resistant primers and even finishes across lobbies and cabins',
      'Weekend or night-shift scheduling available to avoid workspace interruptions',
    ],
    idealProperties: [
      'Commercial Lobbies & Corridors',
      'Industrial Bays & Warehouses',
      'Hospitality Rooms & Dining Areas',
      'Institutional Campuses',
    ],
    processHighlights: [
      'Wall moisture check, crack putty patching, and smooth sanding',
      'Two-coat commercial emulsion or industrial floor-marking application',
      'Masking removal and clean final inspection with your facility team',
    ],
    faqs: [
      {
        id: 'paint-weekend',
        title: 'Do you execute office painting over weekends or night shifts?',
        content:
          'Yes. Painting in active corporate offices, hotels, and hospitals is routinely scheduled during weekends or off-peak shift hours with full furniture masking.',
      },
      {
        id: 'paint-material',
        title: 'Does Eagle GFS supply the commercial paints and primers?',
        content:
          'Yes. We supply approved interior emulsions, exterior weather coats, primers, putty, and tools through our Hardware & Painting category.',
      },
    ],
    relatedIds: ['civil', 'carpentry', 'vinyl-film'],
  },
  welding: {
    seoTitle: 'On-Site Steel Welding & Gate Repair Bangalore | Eagle GFS',
    seoDescription:
      'Dependable on-site commercial steel welding for factory gates, stair handrails, machinery bases, and structural metal frames in Bangalore by Eagle GFS.',
    h1Heading: 'Commercial Welding Works & Structural Steel Repairs',
    imageAlt:
      'Skilled welding technician performing safe on-site structural steel repair with protective gear',
    overview:
      'Damaged perimeter gates, stair handrails, machinery bases, and structural metal frames create avoidable site safety risks. Our welding team brings portable equipment for clean, durable on-site steel repair and reinforcement.',
    benefits: [
      'Safe perimeter and spark-containment practices inside commercial sites',
      'Restores structural strength of heavy entry gates, hinges, and safety rails',
      'Grinding and anti-rust primer finishing on repaired weld joints',
    ],
    idealProperties: [
      'Factories & Manufacturing Units',
      'Warehouses & Loading Bays',
      'Commercial Building Basements',
      'Security Gate Perimeters',
    ],
    processHighlights: [
      'Site safety clearance and heat-shielding around adjacent finishes',
      'Precision arc/MIG weld reinforcement on steel joints and brackets',
      'Weld seam dressing and anti-corrosion primer touch-up',
    ],
    faqs: [
      {
        id: 'weld-safety',
        title: 'How do you manage fire and spark safety during on-site welding?',
        content:
          'Our crews clear adjacent flammables, deploy heat shields around finishes, wear protective welding PPE, and finish every joint with clean grinding and anti-rust primer.',
      },
      {
        id: 'weld-fab',
        title: 'Can welding repairs be combined with new metal gate or railing fabrication?',
        content:
          'Yes. We handle both urgent on-site weld repairs and custom mild-steel or stainless-steel fabrication under one job scope.',
      },
    ],
    relatedIds: ['fabrication', 'civil', 'electricals-electronics'],
  },
  fabrication: {
    seoTitle: 'Factory Fabrication Work in Bangalore | Eagle GFS',
    seoDescription:
      'Custom mild-steel and stainless fabrication work for factories and commercial sites in Bangalore—gates, railings, racks, and AC stands by Eagle GFS.',
    h1Heading: 'Custom Commercial Metal Fabrication & Security Installations',
    imageAlt:
      'Custom mild-steel gates, staircase railings, and factory fabrication work in Bangalore by Eagle GFS',
    overview:
      'Factories, warehouses, and commercial buildings across Bengaluru—including industrial units—rely on sturdy metalwork for daily safety and storage. Eagle GFS executes custom mild-steel and stainless fabrication work for gates, handrails, safety grilles, AC stands, cable trays, and steel storage racks.',
    benefits: [
      'Custom measurements taken on site before steel fabrication begins',
      'Clean MS and SS weld joints with anti-rust coating for long service life',
      'Suited for staircases, parking perimeters, rooftop utility cages, and racks',
    ],
    idealProperties: [
      'Industrial Plants & Storage Facilities',
      'Commercial Buildings & Parking Decks',
      'Retail Complexes & Rooftop Terraces',
      'Educational Campuses',
    ],
    processHighlights: [
      'On-site dimension survey and load-requirement confirmation',
      'Custom frame cutting, welding, and protective primer/paint finishing',
      'Anchored on-site installation and structural stability check',
    ],
    faqs: [
      {
        id: 'fab-custom',
        title: 'Are metal gates, grilles, and racks built to custom site measurements?',
        content:
          'Yes. Our team measures every staircase, utility bay, perimeter gate, or storage wall on site before fabrication and anchoring.',
      },
      {
        id: 'fab-rust',
        title: 'What finish do you use for outdoor mild-steel fabrications?',
        content:
          'All exterior mild-steel frames receive surface cleaning, anti-rust primer coats, and weather-resistant commercial enamel finish.',
      },
    ],
    relatedIds: ['welding', 'civil', 'toughened-glass'],
  },
  civil: {
    seoTitle: 'Office Civil Repair & Waterproofing Bangalore | Eagle GFS',
    seoDescription:
      'Prompt office civil repair work in Bangalore including wall plastering, false ceiling fixes, floor leveling, and terrace waterproofing by Eagle GFS.',
    h1Heading: 'Commercial Civil Maintenance & Building Repair Solutions',
    imageAlt:
      'Office civil repair crew handling masonry patching, plastering, and commercial waterproofing',
    overview:
      'Small masonry cracks, loose false ceiling tiles, or terrace dampness quickly become costly structural headaches if left unaddressed. Eagle GFS performs practical office civil repair work across Bengaluru—handling plastering, partition wall upkeep, floor leveling, and targeted washroom or roof waterproofing.',
    benefits: [
      'Stops terrace and washroom dampness before it damages interior finishes',
      'Clean masonry patching and ceiling grid restoration across active floors',
      'Combined tiling, waterproofing, and wall repair under one team',
    ],
    idealProperties: [
      'Commercial Office Towers',
      'Hotels & Banquet Properties',
      'Factories & Plant Utilities',
      'Hospitals & Clinics',
    ],
    processHighlights: [
      'Root-cause inspection of dampness, plaster spalling, or masonry cracks',
      'Proper substrate chipping, waterproofing coat, and level plastering',
      'Clean curing and debris clearance prior to site handover',
    ],
    faqs: [
      {
        id: 'civil-seepage',
        title: 'Can you diagnose and treat terrace or washroom water seepage?',
        content:
          'Yes. Our civil team inspects dampness sources, treats joints or sunken areas with waterproofing compounds, and restores masonry and tile finishes.',
      },
      {
        id: 'civil-ceiling',
        title: 'Do you repair false ceilings alongside wall and floor upkeep?',
        content:
          'Yes. Minor gypsum and grid false ceiling panel repairs are handled alongside masonry and painting work.',
      },
    ],
    relatedIds: ['tiles-marble-work', 'painting', 'plumbing'],
  },
  'toughened-glass': {
    seoTitle: 'Toughened Glass Partition Work Bangalore | Eagle GFS',
    seoDescription:
      'Durable toughened glass partition work, conference cabin doors, and floor-spring repair for Bangalore offices by Eagle GFS. Call +91 95389 98799.',
    h1Heading: 'Commercial Glass Installation, Doors & Partition Repairs',
    imageAlt:
      'Toughened glass partition work and office cabin door with aligned floor-spring hardware in Bangalore',
    overview:
      'Clear glass cabins keep offices bright, open, and quiet for meetings—provided hinges and floor springs stay aligned. Eagle GFS carries out commercial toughened glass partition work and door installations in Bangalore, while fixing scraping doors, patch fittings, and cracked panes promptly.',
    benefits: [
      'Smooth, quiet swing action with aligned floor springs and closers',
      'Prompt replacement of damaged panes to restore premise safety',
      'Seamless coordination with privacy frost film and door access hardware',
    ],
    idealProperties: [
      'Corporate Offices & Boardrooms',
      'Shopping Malls & Retail Showrooms',
      'Hotel Lobbies & Commercial Entrances',
      'Hospitals & Diagnostics Centers',
    ],
    processHighlights: [
      'Exact thickness, hinge cutout, and opening clearance check',
      'Safe removal of damaged glass or alignment of patch fittings and closers',
      'Final swing, lock-latch, and edge-seal inspection',
    ],
    faqs: [
      {
        id: 'glass-floorspring',
        title: 'Can you repair misaligned or fast-closing glass doors without replacing the glass?',
        content:
          'Yes. In many cases, replacing or calibrating the floor spring, pivot, and patch fittings restores smooth, safe door alignment.',
      },
      {
        id: 'glass-film',
        title: 'Can privacy frosting be added right after installing office glass partitions?',
        content:
          'Yes. We pair glass partition work with custom frosted privacy vinyl and safety striping.',
      },
    ],
    relatedIds: ['vinyl-film', 'carpentry', 'urinal-water-tap-sensor-amc'],
  },
  'vinyl-film': {
    seoTitle: 'Frosted Film for Office Glass Bangalore | Eagle GFS',
    seoDescription:
      'Add cabin privacy and glare control with neat frosted film for office glass, logo graphics, and solar tints in Bangalore. Contact Eagle GFS today.',
    h1Heading: 'Commercial Vinyl & Glass Film Installation Solutions',
    imageAlt:
      'Meeting room glass wall fitted with neat frosted film for office glass privacy in Bangalore',
    overview:
      'Open glass cabins often need discreet privacy or relief from harsh afternoon sun glare. Eagle GFS installs bubble-free frosted film for office glass, subtle safety stripes, custom vinyl graphics, and heat-reducing solar window tints cleanly across Bengaluru offices.',
    benefits: [
      'Instant cabin privacy without replacing existing glass panels',
      'Solar heat-control tint helps lower indoor heat buildup near windows',
      'Clean edge trimming and optional branded frosted safety stripes',
    ],
    idealProperties: [
      'IT Companies & Meeting Rooms',
      'Medical Clinics & Consultation Cabins',
      'Commercial Frontages & Banks',
      'Educational Administrative Blocks',
    ],
    processHighlights: [
      'Deep glass surface cleaning and measurement templating',
      'Wet-application squeegee installation preventing trapped air bubbles',
      'Crisp perimeter trimming and 24-hour cure guidance',
    ],
    faqs: [
      {
        id: 'vinyl-replace',
        title: 'Can old peeled or bubbled office frost film be removed and replaced cleanly?',
        content:
          'Yes. Our installers strip old adhesive film cleanly, polish the glass surface, and apply fresh bubble-free frosted or solar control film.',
      },
      {
        id: 'vinyl-glare',
        title: 'Do solar window films help reduce heat glare inside glass-front offices?',
        content:
          'Yes. Commercial sun-control window tints cut harsh afternoon glare while preserving outward visibility.',
      },
    ],
    relatedIds: ['toughened-glass', 'painting', 'carpentry'],
  },
  'carpet-chair-shampooing': {
    seoTitle: 'Office Carpet Cleaning & Chair Repair | Eagle GFS',
    seoDescription:
      'On-site office carpet cleaning, upholstery shampooing, and hydraulic chair repair across Bangalore, Koramangala, and HSR Layout by Eagle GFS.',
    h1Heading: 'On-Site Office Chair Repair & Deep Carpet Cleaning Services',
    imageAlt:
      'On-site office carpet shampooing and chair repair crew cleaning commercial flooring in Bangalore',
    overview:
      'Keep seating comfortable and office flooring spotless without expensive replacement cycles. Across Bengaluru—including offices in Koramangala and HSR Layout—our technicians perform on-site office chair repair (wheels, hydraulic cylinders, bases, armrests) alongside weekend deep carpet and chair shampoo extraction.',
    benefits: [
      'Saves substantial capital by restoring existing ergonomic office chairs',
      'Deep foam extraction lifts dust, coffee stains, and odors from high-traffic carpets',
      'Planned over weekends so workstations are dry and ready Monday morning',
    ],
    idealProperties: [
      'IT Hubs & Open-Plan Workspaces',
      'Offices in Koramangala, HSR Layout & CBD',
      'Hotels, Auditoriums & Conference Halls',
      'Corporate Executive Suites',
    ],
    processHighlights: [
      'Chair-by-chair mechanical inspection (gas lift, castors, base, tilt)',
      'Targeted spotting followed by mechanical extraction shampooing',
      'Air-dry planning and post-cleaning inspection',
    ],
    faqs: [
      {
        id: 'carpet-frequency',
        title: 'How often should office carpets be shampooed?',
        content:
          'Most corporate offices schedule deep carpet extraction every quarter to six months, with high-footfall reception and pantry zones cleaned more frequently depending on dust and spills.',
      },
      {
        id: 'chair-onsite',
        title: 'Are broken chair gas lifts, wheels, and bases repaired right at our office?',
        content:
          'Yes. Technicians carry compatible chair castors, hydraulic cylinders, bases, and armrests to restore seating on site across Bengaluru without shipping chairs away.',
      },
      {
        id: 'carpet-dry',
        title: 'When do you clean office carpets so seating areas stay usable?',
        content:
          'Carpet and chair shampooing is typically scheduled on Friday evenings or Saturdays so fabrics dry cleanly before Monday operations.',
      },
    ],
    relatedIds: ['carpentry', 'urinal-water-tap-sensor-amc', 'tiles-marble-work'],
  },
  'tiles-marble-work': {
    seoTitle: 'Office Tile & Marble Repair Bangalore | Eagle GFS',
    seoDescription:
      'Fix cracked office tiles, re-grout washrooms, and restore lobby marble shine across Bangalore with neat commercial floor care from Eagle GFS.',
    h1Heading: 'Commercial Tiles, Grouting & Marble Maintenance Works',
    imageAlt:
      'Precision commercial office tile and marble repair with waterproof epoxy grouting in Bangalore',
    overview:
      'Chipped floor tiles, hollow wall claddings, and stained grout joints create trip hazards and compromise hygiene in lobbies and washrooms. We deliver accurate tile and marble repair for offices across Bangalore, including stain-resistant epoxy grouting, stone counters, and lobby polishing.',
    benefits: [
      'Eliminates loose or cracked floor tiles in busy walkways and washrooms',
      'Clean waterproof epoxy/cement grouting resists moisture and grime',
      'Restores natural shine on granite and marble reception counters and lobbies',
    ],
    idealProperties: [
      'Hotels, Malls & Lobby Atriums',
      'Commercial Restrooms & Pantries',
      'Hospitals & Clean Corridors',
      'Corporate Office Campuses',
    ],
    processHighlights: [
      'Controlled cutting out of damaged tiles without disturbing nearby stones',
      'Level adhesive bedding, uniform spacing, and stain-resistant grouting',
      'Multi-stage stone polishing or sealed grout cleanup',
    ],
    faqs: [
      {
        id: 'tile-spot',
        title: 'Can single cracked corridor tiles be replaced without redoing the whole floor?',
        content:
          'Yes. We carefully cut out only damaged tiles, bed matched replacements level, and apply waterproof grouting around the perimeter.',
      },
      {
        id: 'tile-grout',
        title: 'Do you re-grout washroom floors to stop seepage and stains?',
        content:
          'Yes. Epoxy and waterproof washroom grouting helps block water penetration and simplifies daily housekeeping.',
      },
    ],
    relatedIds: ['civil', 'plumbing', 'urinal-water-tap-sensor-amc'],
  },
  'urinal-water-tap-sensor-amc': {
    seoTitle: 'Sensor Tap, Urinal AMC & Mirror Work | Eagle GFS',
    seoDescription:
      'Keep office restrooms hygienic with sensor tap maintenance, urinal sensor AMC plans, and custom restroom mirror installation in Bangalore by Eagle GFS.',
    h1Heading: 'Restroom Mirror Installation & Touchless Sensor AMC Services',
    imageAlt:
      'Modern commercial restroom in Bangalore with custom mirror installation and automated urinal tap sensors',
    overview:
      'Touchless washroom fixtures save water and elevate hygiene when maintained regularly. Eagle GFS handles custom restroom mirror installation alongside scheduled sensor tap maintenance and urinal sensor AMCs for offices across Bangalore.',
    benefits: [
      'Eliminates stuck valves, dry solenoids, and dead sensor batteries proactively',
      'Maintains hygienic, hands-free restroom operation in high-footfall facilities',
      'Clean backlit and frameless washroom mirror installation matched to layout',
    ],
    idealProperties: [
      'Shopping Malls & Multiplexes',
      'Corporate Towers & Tech Parks',
      'Hotels, Restaurants & Hospitals',
      'Manufacturing Plant Washrooms',
    ],
    processHighlights: [
      'Sensor calibration, strainer cleaning, solenoid & power pack inspection',
      'Scheduled preventive AMC checklists across every restroom bay',
      'Prompt replacement of genuine compatible sensor cartridges and mirrors',
    ],
    faqs: [
      {
        id: 'sensor-amc',
        title: 'What is included in your washroom urinal and tap sensor AMC?',
        content:
          'Our scheduled AMC covers sensor lens calibration, strainer cleaning, solenoid valve inspection, battery/adapter checks, and prompt replacement of faulty parts.',
      },
      {
        id: 'mirror-custom',
        title: 'Do you mount custom plain and LED backlit mirrors for office washrooms?',
        content:
          'Yes. We supply and mount custom-sized plain and backlit washroom mirrors cleanly during restroom upgrades or AMC handovers.',
      },
    ],
    relatedIds: ['plumbing', 'tiles-marble-work', 'electricals-electronics'],
  },
};
