export interface ProductSupplyBriefSection {
  heading: string;
  body: string;
}

export interface ProductDetailSeoSupplement {
  seoTitle: string;
  seoDescription: string;
  h1Heading: string;
  introParagraph: string;
  imageAlt: string;
  galleryAlts?: string[];
  supplyBriefHeading: string;
  supplyBriefSections: ProductSupplyBriefSection[];
  itemDescriptions: string[];
}

export const PRODUCT_DETAIL_SUPPLEMENT: Record<string, ProductDetailSeoSupplement> = {
  'electricals-lightings': {
    seoTitle: 'Wholesale Electrical Materials Bangalore | Eagle GFS',
    seoDescription:
      'Source wholesale electrical materials in Bangalore—LED lighting, commercial wires, cables, and MCB switchgear spares from Eagle GFS Wilson Garden.',
    h1Heading: 'Commercial Electricals & LED Lighting Supply',
    introParagraph:
      'Keep offices, hotels, and factories reliably powered with wholesale electrical materials supplied through our Wilson Garden desk in Bangalore—including commercial lighting, wires, cables, and switchgear options in our catalogue from Polycab, Finolex, Philips, and Schneider Electric alongside maintenance spares.',
    imageAlt:
      'Commercial electrical switches, LED lighting panels, and circuit protection supplies by Eagle GFS',
    galleryAlts: [
      'Commercial MCBs, MCCBs, RCCBs, and circuit protection breakers supplied by Eagle GFS',
      'Recessed and surface architectural LED ceiling downlights, panels, and track fixtures',
      'Modular electrical wall switches, multi-pin sockets, dimmer regulators, and stainless plates',
      'Multi-core copper armoured cables, industrial wire reels, and flexible PVC conduits',
      'Surface and recessed electrical PVC junction boxes, GI switch boxes, and conduit tees',
      'Industrial power contactors, overload relays, selector switches, DIN terminal blocks, and pilot lamps',
      'Metallic and polycarbonate electrical DB distribution boards and energy meter enclosures',
      'Commercial LED A-bulbs, GU10 reflector spotlights, and decorative filament lamps',
      'Weatherproof outdoor LED floodlights, street fixtures, bulkhead fittings, and motion lamps',
      'Industrial UFO LED high-bay luminaires and vapor-tight twin LED tube battens',
    ],
    supplyBriefHeading: 'Structured Electrical Procurement for Active Workplaces',
    supplyBriefSections: [
      {
        heading: 'Facility-Grade Lighting & Circuit Spares',
        body: 'From daily LED tube and downlight replacements across corporate floors to panel breakers, contactors, and distribution enclosures in utility rooms, every order is matched to commercial building specifications.',
      },
      {
        heading: 'Single-Desk Sourcing & Scheduled Replenishment',
        body: 'Consolidate wires, modular switches, junction boxes, and backup fittings into one itemized quotation coordinated from our Wilson Garden hub—reducing multi-vendor delays for maintenance teams.',
      },
    ],
    itemDescriptions: [
      'Energy-efficient indoor panels, downlights, tube battens, and weatherproof outdoor flood or high-bay fixtures tailored for bright, uniform illumination across offices, lobbies, and warehouses.',
      'Heavy-duty modular switch plates, multi-pin sockets, metallic and polycarbonate DB enclosures, and reliable MCB, MCCB, and RCCB circuit protection for safe load distribution.',
      'Multi-core copper wires, armoured cables, PVC flexible conduits, surface or GI junction boxes, and handheld electrical testers stocked for clean routing and troubleshooting.',
      'Essential panel contactors, overload relays, DIN terminal blocks, selector switches, and indicator spares kept ready so building electricians resolve outages without downtime.',
    ],
  },
  'plumbing-sanitaryware': {
    seoTitle: 'Plumbing & Sanitaryware Supplier Bangalore | Eagle GFS',
    seoDescription:
      'Bulk plumbing and sanitaryware supplier in Bangalore offering CPVC/PVC pipes, commercial taps, valves, and washroom sensor spares from Eagle GFS.',
    h1Heading: 'Commercial Plumbing & Sanitaryware Material Supply',
    introParagraph:
      'Source dependable commercial plumbing and sanitaryware supplies across Bangalore—CPVC, PVC, and GI pipes, heavy-duty valves, basin mixers, flush spares, and touchless urinal or tap sensor components for uninterrupted washroom upkeep.',
    imageAlt:
      'Commercial plumbing pipes, valves, sanitaryware fixtures, and sensor spares supplied by Eagle GFS',
    galleryAlts: [
      'CPVC, UPVC, and PVC plumbing pipes, solvent cement, elbows, tees, and ball valves',
      'Chrome commercial basin faucets, pillar taps, wall mixers, and angle control valves',
      'Ceramic commercial EWC commodes, cistern tanks, urinals, and sanitary fixtures',
      'Pedestal, tabletop, under-counter, and wall-mounted ceramic wash basins',
      'Overhead rain showers, hand showers, shower arms, rails, and bath diverters',
      'Heavy-duty brass gate valves, ball valves, non-return check valves, and bibcocks',
      'GI and stainless-steel threaded pipe elbows, unions, tees, nipples, and flanges',
      'Commercial flanged and threaded bulk water flow meters for facility pipelines',
      'Galvanized steel, stainless steel, and copper plumbing pipes with clamps',
      'Stainless braided inlet hoses, bottle traps, floor drain gratings, and PTFE tapes',
    ],
    supplyBriefHeading: 'Dependable Washroom & Pipeline Material Fulfillment',
    supplyBriefSections: [
      {
        heading: 'High-Traffic Commercial Washroom Readiness',
        body: 'Heavy-usage commercial restrooms require genuine cartridges, angle valves, and touchless sensor components that resist frequent wear and prevent costly water leakage across busy shifts.',
      },
      {
        heading: 'Paired With Plumbing Maintenance Teams',
        body: 'Combine bulk pipe and sanitaryware dispatches directly with our preventive plumbing and urinal-sensor AMC technicians for seamless end-to-end leak control.',
      },
    ],
    itemDescriptions: [
      'Pressure-rated CPVC, PVC, and GI pipes alongside precision elbows, tees, couplings, ball valves, and non-return valves engineered for dependable cold and hot water lines.',
      'Commercial pillar taps, basin mixers, health faucets, overhead showers, and bottle traps designed for clean operation across office blocks, hospitality suites, and canteens.',
      'Automated urinal and basin sensor valves, solenoid cartridges, diaphragm flush kits, and power adapters stocked for fast turnaround on touchless washroom repairs.',
      'Wall-mounted soap dispensers, tissue holders, towel rails, and stainless-steel floor drain gratings built to maintain hygienic, clutter-free commercial restrooms.',
    ],
  },
  'carpentry-tools': {
    seoTitle: 'Carpentry Hardware & Plywood Supplier | Eagle GFS',
    seoDescription:
      'Bulk commercial plywood, laminates, hydraulic door closers, hinges, cabinet locks, and carpentry repair tools supplied in Bangalore by Eagle GFS.',
    h1Heading: 'Commercial Carpentry Hardware, Boards & Tools Supply',
    introParagraph:
      'Outfit facility maintenance teams and interior fit-out schedules with commercial plywood, laminates, hydraulic door closers, hinges, locks, wood adhesives, and dependable everyday carpentry hand tools.',
    imageAlt:
      'Commercial carpentry hardware, door closers, laminates, and woodworking tools by Eagle GFS',
    galleryAlts: [
      'Planed timber planks and hardwood framing battens supplied by Eagle GFS',
      'Commercial plywood, OSB, MDF, and engineered wood board sheets for joinery',
      'Wooden skirting mouldings, architraves, and edge beading trims',
      'Structural framing timber beams and solid wood joists for office partitions',
      'Assorted wood screws, countersunk brass screws, and finishing brad nails',
      'Galvanized L-brackets, joist hangers, and steel corner plates for cabinetry',
      'Industrial wood glues, PVA adhesives, caulk tubes, and wood grain fillers',
      'Sandpaper sheets, sanding sponges, orbital sanding discs, and abrasive rolls',
      'Commercial butt hinges, telescopic drawer channels, handles, latches, and magnetic catches',
      'Fluted wooden dowels, joinery biscuits, tenons, and wedges for furniture assembly',
    ],
    supplyBriefHeading: 'Workspace Joinery, Door Hardware & Repair Supplies',
    supplyBriefSections: [
      {
        heading: 'Built for Continuous Workstation & Door Upkeep',
        body: 'Office cabin doors, storage pedestals, and reception counters face constant mechanical stress; we supply matched hydraulic closers, soft-close hinges, and locks ready for quick fitment.',
      },
      {
        heading: 'One-Stop Material Pack With Site Carpenters',
        body: 'Order full sheets, laminates, adhesives, and fasteners in consolidated dispatches calibrated cleanly for repair jobs or scheduled floor refurbishments.',
      },
    ],
    itemDescriptions: [
      'Moisture-resistant commercial plywood, decorative surface laminates, edge beadings, and engineered wooden boards suitable for partitions, workstations, and storage cabinets.',
      'Heavy-duty hydraulic door closers, concealed and butt hinges, tower bolts, and mortise or cam cabinet locks engineered for smooth daily operation on cabin and entry doors.',
      'Industrial wood adhesives, surface fillers, precision wood screws, cabinet handles, and telescopic drawer channels for rattle-free desk and pedestal repairs.',
      'Reliable handsaws, wood chisels, bar clamps, planes, and everyday woodworking hand tools packed cleanly for on-site maintenance engineers and carpentry crews.',
    ],
  },
  'hardware-painting': {
    seoTitle: 'Hardware & Paint Supplier Bangalore | Eagle GFS',
    seoDescription:
      'Commercial hardware and paint supplier for businesses in Bangalore—wall paints, primers, silicone sealants, fasteners, and putty by Eagle GFS.',
    h1Heading: 'Commercial Hardware, Paints & Sealants Material Supply',
    introParagraph:
      'Maintain building walls, corridors, and utility fixtures with bulk commercial interior emulsions, exterior paints, primers, rollers, heavy-duty fasteners, anchors, and silicone waterproofing sealants supplied across Bangalore.',
    imageAlt:
      'Commercial interior paints, primers, brushes, fasteners, and waterproofing sealants by Eagle GFS',
    galleryAlts: [
      'Paint rollers, trays, color finish swatches, and masking tapes supplied by Eagle GFS',
      'Commercial interior and exterior wall paint tins in bulk colors supplied by Eagle GFS',
      'Painting brushes, putty scrapers, wire brushes, and sanding tools for wall prep',
      'Portland cement, ACC cement, white cement, and OPC 53 grade bags for civil repairs',
      'Beige and travertine ceramic and porcelain floor tiles supplied by Eagle GFS',
      'Patterned terracotta and wood-plank commercial flooring tiles supplied by Eagle GFS',
      'Polished natural granite and marble stone slabs in commercial finishes',
      'Concrete mixers, wheelbarrows, compactors, and site civil machinery for facility upkeep',
      'Manual tile cutters, notched trowels, rubber mallets, plumb bobs, and spirit levels',
      'Angle grinders, cordless drills, tile spacers, work gloves, and protective goggles',
    ],
    supplyBriefHeading: 'Commercial Coatings, Fasteners & Waterproofing Stock',
    supplyBriefSections: [
      {
        heading: 'Consistent Shades & Surface Protection',
        body: 'From scuff-resistant interior corridor emulsions to weatherproof exterior masonry coatings and rust primers, our bulk batches keep multi-floor properties visually uniform.',
      },
      {
        heading: 'Ready Hardware & Structural Sealants',
        body: 'Source wall anchors, structural fasteners, crack fillers, and neutral silicone sealants alongside painting consumables for timely facility repairs.',
      },
    ],
    itemDescriptions: [
      'Washable interior wall emulsions, weatherproof exterior paints, damp-proof primers, and metal or wood enamels formulated for clean coverage across high-traffic workspaces.',
      'Professional angular brushes, lint-free rollers, extension poles, low-tack masking tapes, paint trays, and thinners selected for neat, low-splatter commercial repainting.',
      'Galvanized bolts, nuts, heavy-duty expansion wall anchors, shelf brackets, and structural fasteners stocked in boxed quantities for secure wall and rack mounting.',
      'Neutral cure silicone sealants, elastomeric waterproofing compounds, wall putty, and crack fillers to seal joints, window frames, and wet utility zones effectively.',
    ],
  },
  'cutlery-crockeries': {
    seoTitle: 'Office Crockery & Cutlery Supplier | Eagle GFS',
    seoDescription:
      'Supply durable crockery and cutlery for corporate offices, executive lounges, canteens, and hotels in Bangalore through Eagle GFS bulk sourcing.',
    h1Heading: 'Commercial Cutlery & Crockeries Supply for Hospitality & Dining',
    introParagraph:
      'Keep hotels, resorts, cafeterias, and corporate dining spaces well stocked with durable commercial dinner plates, quarter plates, bowls, cups, water glassware, and stainless-steel cutlery supplied cleanly in bulk.',
    imageAlt:
      'Commercial hospitality dinner plates, cups, glassware, and stainless cutlery supplied by Eagle GFS',
    galleryAlts: [
      'White porcelain dinner plates, quarter plates, and side plates for commercial dining',
      'Stacked ceramic soup bowls, cereal bowls, and matching saucers for hospitality',
      'Corporate lounge white porcelain tea cups and saucers supplied by Eagle GFS',
      'Bulk glazed ceramic coffee mugs for corporate pantries and conference rooms',
      'Gold-accent stainless-steel dinner forks and salad forks for hospitality service',
      'Stainless-steel serrated dinner knives and butter knives in commercial packs',
      'Polished stainless-steel tablespoons, teaspoons, and soup spoons for events',
      'Clear highball water glasses and heavy-base tumblers for dining spaces',
      'Commercial stemmed wine, champagne flute, and banquet cocktail glassware',
      'Stainless-steel canteen thali plates, hot casseroles, water jugs, tumblers, and katoris',
    ],
    supplyBriefHeading: 'Hospitality Diningware & Corporate Canteen Supply',
    supplyBriefSections: [
      {
        heading: 'Uniform Sets for Executive & Staff Dining',
        body: 'Matching chip-resistant crockery, clear glassware, and polished stainless-steel cutlery maintain clean presentation standards across boardrooms, cafeterias, and guest lounges.',
      },
      {
        heading: 'Repeatable Top-Up Quantities',
        body: 'Replenish breakage effortlessly with matched batch reorders delivered across corporate campuses and hospitality properties.',
      },
    ],
    itemDescriptions: [
      'Chip-resistant full dinner plates, quarter snack plates, soup bowls, and rectangular serving platters sized for executive dining rooms, banquets, and staff cafeterias.',
      'Matched ceramic tea cups, saucers, insulated coffee mugs, crystal-clear water tumblers, and table jugs suited for conference hospitality and breakrooms.',
      'Food-grade stainless-steel tablespoons, dessert forks, butter knives, soup spoons, and buffet serving ladles finished cleanly for daily commercial dishwashing cycles.',
      'Standardized bulk dining sets curated for seamless table uniform continuity across corporate guest houses, hotels, training centers, and canteen floors.',
    ],
  },
  'housekeeping-materials': {
    seoTitle: 'Bulk Housekeeping Materials Supplier | Eagle GFS',
    seoDescription:
      'Order bulk housekeeping materials for offices in Bangalore—floor cleaners, washroom tissues, mops, bins, and hygiene chemicals from Eagle GFS.',
    h1Heading: 'Commercial Housekeeping Chemicals & Hygiene Consumables',
    introParagraph:
      'Support daily sanitation across offices, hotels, hospitals, and plants with scheduled bulk deliveries of floor cleaners, disinfectants, carpet shampoos, tissue rolls, liquid handwash, mops, dustbins, and janitorial trolleys.',
    imageAlt:
      'Commercial housekeeping cleaning chemicals, washroom tissues, mops, and janitorial supplies by Eagle GFS',
    galleryAlts: [
      'Commercial yellow mop wringer bucket, caution sign, string mops, and floor squeegee',
      'Janitorial multi-tier housekeeping cart, hotel linen trolley, and utility push cart',
      'Color-coded wheeled commercial waste bins for dry, wet, and hazardous segregation',
      'Bulk 5-liter floor cleaners, glass sprays, disinfectants, and hygiene chemical cans',
      'Stainless window glass squeegees, trigger spray bottles, microfiber cloths, and sponges',
      'Commercial wall-mounted liquid soap, jumbo tissue, paper towel, and odor dispensers',
      'Bulk 2-ply jumbo toilet paper rolls, kitchen towel rolls, and boxed facial tissues',
      'Commercial wet-and-dry stainless vacuum cleaner and single-disc floor scrubber machine',
      'Color-coded flat mop heads, telescopic aluminum poles, feather dusters, and brooms',
      'Janitorial carry caddy, rubber cleaning gloves, scrub brushes, and scouring pads',
    ],
    supplyBriefHeading: 'Scheduled Sanitation & Hygiene Inventory Control',
    supplyBriefSections: [
      {
        heading: 'Prevent Stockouts Across Busy Shifts',
        body: 'Monthly and bi-weekly replenishment schedules keep floor disinfectants, washroom tissues, and handwash dispensers consistently filled without emergency local purchasing.',
      },
      {
        heading: 'Matched Tools for Every Surface',
        body: 'Supply color-coded mops, microfiber cloths, waste bins, and cleaning trolleys designed to maintain strict separation between pantry, workspace, and washroom zones.',
      },
    ],
    itemDescriptions: [
      'Concentrated floor cleaners, streak-free glass sprays, low-foam carpet extraction shampoos, and commercial surface disinfectants suitable for daily building sanitization.',
      'Soft 2-ply jumbo toilet rolls, M-fold hand towels, facial tissues, pH-balanced liquid handwash refills, and metered air fresheners for pristine washrooms.',
      'Heavy-duty spin and flat mops, soft and hard brooms, color-coded microfiber dusters, pedal dustbins, and multi-tier janitorial wringer trolleys.',
      'Reliable consolidated monthly dispatches planned cleanly around headcount and floor area for corporate towers, hospitals, factories, and educational campuses.',
    ],
  },
  'office-equipments': {
    seoTitle: 'Office Equipment Supplier Bangalore | Eagle GFS',
    seoDescription:
      'Trusted office equipment supplier in Bangalore for shredders, hand dryers, vacuums, dispensers, and replacement chair parts from Eagle GFS.',
    h1Heading: 'Commercial Office Equipments & Workplace Machinery Supply',
    introParagraph:
      'Equip modern administrative floors and maintenance bays with commercial shredders, laminators, washroom hand dryers, air purifiers, commercial vacuum cleaners, and replacement office chair wheels, armrests, and hydraulic cylinders.',
    imageAlt:
      'Commercial office equipment, chair spare parts, hand dryers, and facility vacuum cleaners by Eagle GFS',
    galleryAlts: [
      'Ergonomic office chair castors, armrests, hydraulic gas cylinder, and five-star base',
      'Commercial HEPA indoor office air purifier and cylindrical replacement filter',
      'Cross-cut corporate document paper shredder on castors for admin security',
      'Desktop multifunction monochrome laser printer, copier, and flatbed scanner',
      'Workstation articulated desk lamp, monitor riser, wrist rests, footrest, and calculator',
      'Mobile magnetic dry-erase whiteboard, tripod flipchart easel, cork board, and markers',
      'A4 white copier printing paper reams, brown clasp envelopes, and office envelopes',
      'Spiral notebooks, ruled pads, highlighters, gel pens, and whiteboard markers',
      'Lever-arch box files, hanging file folders, mesh desk letter trays, and document holders',
      'Brushed stainless-steel lobby dome dustbins, recycling units, and ash-tray receptacles',
    ],
    supplyBriefHeading: 'Workplace Machines & Ergonomic Spare Components',
    supplyBriefSections: [
      {
        heading: 'Reliable Administrative & Cleaning Hardware',
        body: 'Equip reception, mailroom, and housekeeping teams with continuous-duty shredders, vacuum cleaners, and high-speed hand dryers engineered for daily corporate traffic.',
      },
      {
        heading: 'Cost-Saving Workstation & Chair Spares',
        body: 'Extend office furniture lifespans affordably by replacing worn castors, gas lifts, and armrests rather than discarding entire ergonomic seating units.',
      },
    ],
    itemDescriptions: [
      'Cross-cut paper shredders, pouch laminators, thermal receipt or office printers, and binding machines built for busy administrative and finance desks.',
      'Heavy-duty nylon chair wheels, pneumatic hydraulic gas lift cylinders, ergonomic armrests, and five-star bases stocked for rapid on-site workstation restoration.',
      'Touchless high-speed washroom hand dryers, HEPA indoor air purifiers, and wall-mounted foam or sanitizer dispensers suited for high-occupancy common areas.',
      'Wet-and-dry commercial vacuum cleaners, air blowers, and facility inspection equipment tailored for lobbies, carpets, and plant utility rooms.',
    ],
  },
  'stationery-materials': {
    seoTitle: 'Office Stationery Supplier Bangalore | Eagle GFS',
    seoDescription:
      'Reliable corporate office stationery supplier in Bangalore for A4 copier paper, box files, markers, registers, and desk essentials by Eagle GFS.',
    h1Heading: 'Corporate Stationery & Office Consumables Material Supply',
    introParagraph:
      'Simplify recurring workplace procurement with scheduled bulk dispatches of A4 and A3 printing paper, registers, box files, binders, printer cartridges, packing tapes, and everyday desk stationery across departments.',
    imageAlt:
      'Bulk corporate stationery materials including copier paper, box files, markers, and desk supplies by Eagle GFS',
    galleryAlts: [
      'Spiral notebooks, hardcover journals, yellow legal pads, and sticky note cubes',
      'Commercial ballpoint pens, gel pens, pencils, neon highlighters, and markers',
      'Lever-arch box files, ring binders, button folders, and hanging file pockets',
      'Heavy-duty desk staplers, staple removers, 2-hole punch, binder clips, and paper clips',
      'Glue sticks, PVA glue bottles, clear BOPP packing tapes, and correction tapes',
      'Wire mesh desk letter trays, vertical file sorters, magazine racks, and clipboards',
      'Office stainless scissors, snap-off utility cutters, acrylic and steel rulers',
      'A4 white copier printing paper reams alongside kraft clasp and white envelopes',
      'Self-inking rubber stamps, dual-color ink pads, ink bottles, and dry-erase markers',
      'Clear display books, punched document sheet protectors, ID badge holders, and lanyards',
    ],
    supplyBriefHeading: 'Centralized Stationery & Paper Requisition',
    supplyBriefSections: [
      {
        heading: 'Single Purchase Order Across Departments',
        body: 'Eliminate fragmented retail bills by grouping copier paper reams, filing folders, markers, and dispatch tapes into a clean monthly corporate delivery schedule.',
      },
      {
        heading: 'Department-Ready Packaging',
        body: 'Orders arrive neatly labeled by box and item count so admin teams can distribute stationery straight to HR, finance, operations, and reception desks.',
      },
    ],
    itemDescriptions: [
      'High-brightness 75 GSM and 80 GSM A4/A3 copier paper reams, ruled attendance registers, spiral notebooks, and repositionable sticky note pads for daily office workflows.',
      'Heavy-board box files, lever arch binders, button folders, whiteboard markers, highlighters, and smooth ballpoint or gel pens in bulk packs.',
      'Toner cartridges, padded courier envelopes, brown BOPP and masking packing tapes, staplers, scissors, and modular desk organizers.',
      'Scheduled bulk delivery plans tailored cleanly around branch headcount for corporate offices, educational institutes, coworking hubs, and manufacturing admin blocks.',
    ],
  },
  'pantry-materials': {
    seoTitle: 'Office Pantry Supplies in Bangalore | Eagle GFS',
    seoDescription:
      'Order bulk pantry supplies for offices in Bangalore—tea bags, coffee premixes, sugar sachets, paper cups, napkins, and bottled water from Eagle GFS.',
    h1Heading: 'Commercial Pantry Consumables & Breakroom Supply',
    introParagraph:
      'Keep corporate breakrooms, boardrooms, and hospitality lounges stocked without stockouts through reliable recurring supplies of tea bags, coffee premixes, creamers, paper cups, stirrers, napkins, and disposable serving wraps.',
    imageAlt:
      'Corporate pantry consumables including tea, coffee premixes, paper cups, and napkins supplied by Eagle GFS',
    galleryAlts: [
      'Bulk 20-liter water cans and packaged mineral drinking water bottles for offices',
      'Commercial tea boxes, tea bags, coffee jars, sugar sticks, and wooden stirrers',
      'Bulk soft drink PET bottles and aluminum beverage cans for office pantries',
      'Digestive biscuits, chocolate-chip cookies, cream wafers, and snack bars in bulk',
      'Orange, apple, and mango fruit juice tetra packs alongside beverage cans',
      'Rippled and plain paper cups, eco plates, bowls, folded napkins, and wooden stirrers',
      'Honey jars, salt and pepper shakers, sugar sachets, ketchup, and condiment packs',
      'Roasted almonds, cashews, mixed dry fruits, seed crackers, and granola snack bars',
      'UHT milk tetra packs, milk powder tins, and single-serve dairy creamer pods',
      'Hot and cold office water dispenser, stainless-steel kettle, and coffee brewer',
    ],
    supplyBriefHeading: 'Seamless Corporate Breakroom & Hospitality Restocking',
    supplyBriefSections: [
      {
        heading: 'Fresh Batch Stock & Predictable Cadence',
        body: 'Beverage premixes, tea bags, and sealed condiments are supplied in fresh commercial lots timed around your monthly employee attendance and visitor volume.',
      },
      {
        heading: 'Hygienic Single-Serve & Eco-Friendly Disposables',
        body: 'Source food-grade paper cups, wooden stirrers, and thick folded napkins together in one clean invoice alongside pantry cleaning supplies.',
      },
    ],
    itemDescriptions: [
      'Assorted dip tea bags, vending-grade coffee premixes, single-serve sugar sachets, dairy creamers, and milk powders packed for clean beverage counters.',
      'Food-safe hot and cold paper cups, birchwood stirrers, embossed table napkins, and non-slip cafeteria serving trays for everyday breakroom service.',
      'Packaged drinking water bottles, biodegradable disposable plates, food-grade tissues, cling film, and aluminum foil wraps for meetings and events.',
      'Coordinated monthly pantry restocking built around shift strength for IT offices, conference suites, guest houses, and campus cafeterias.',
    ],
  },
  'electronics-materials': {
    seoTitle: 'Office Electronics & Cabling Supplier | Eagle GFS',
    seoDescription:
      'Bulk surge protectors, HDMI/LAN/USB office cables, UPS batteries, adapters, and meeting room electronics accessories supplied by Eagle GFS.',
    h1Heading: 'Commercial Electronics Accessories & Workplace Cabling Supply',
    introParagraph:
      'Support IT desks and conference rooms with reliable surge-protected power strips, HDMI, LAN, and USB cabling, adapters, AA/AAA and UPS batteries, emergency lights, and workplace timer controls.',
    imageAlt:
      'Commercial electronics accessories, surge protectors, office cabling, and UPS batteries supplied by Eagle GFS',
    galleryAlts: [
      'Commercial office LCD and LED workstation monitors supplied by Eagle GFS',
      'Business laptops, convertibles, and workplace tablets supplied by Eagle GFS',
      'Workstation desktop towers and compact mini PCs for offices by Eagle GFS',
      'Office multifunction copiers, laser printers, document scanners, and paper shredders',
      'Commercial keyboards, wireless mice, HD webcams, USB hubs, and Wi-Fi routers',
      'Conference room audio systems, noise-canceling headsets, soundbars, and studio speakers',
      'Computer motherboards, internal power supplies, storage drives, adapters, and testing meters',
      'Hospitality and corporate breakroom refrigerators, washers, ovens, and commercial dishwashers',
      'Office pantry electronics including microwaves, electric kettles, coffee brewers, and induction cooktops',
      'Commercial vacuum cleaners, HEPA air purifiers, water dispensers, and cooling fans',
    ],
    supplyBriefHeading: 'Meeting Room, Desk Power & Backup Accessories',
    supplyBriefSections: [
      {
        heading: 'Keep Workstations & AV Rooms Ready',
        body: 'Prevent last-minute presentation delays with stocked HDMI/display patch cords, Cat6 LAN cables, universal travel adapters, and surge-protected desk strips.',
      },
      {
        heading: 'Verified Replacement Batteries & Timers',
        body: 'Keep emergency exit lights, wireless peripherals, and desk UPS units operational with fresh battery stock and programmable timer controls.',
      },
    ],
    itemDescriptions: [
      'Heavy-duty surge-protected multi-socket extension strips, universal power adapters, and spike guards engineered for safe workstation and server rack use.',
      'Shielded HDMI, DisplayPort, Cat6 Ethernet LAN, USB-C, and power patch cords ready for rapid replacement in conference rooms and IT desks.',
      'Long-life alkaline AA/AAA cells for sensor taps and remotes, sealed SMF UPS batteries, LED emergency lights, and multi-port workplace chargers.',
      'Programmable digital power timers, occupancy relays, tabletop power modules, and boardroom display connectivity accessories.',
    ],
  },
  'tools-equipment': {
    seoTitle: 'Tools & Equipment Supplier Bengaluru | Eagle GFS',
    seoDescription:
      'Order commercial hand tools, power drills, aluminum ladders, testing meters, and workplace PPE safety gear from Eagle GFS in Wilson Garden.',
    h1Heading: 'Industrial Hand Tools, Ladders & Workplace Safety Gear Supply',
    introParagraph:
      'Outfit in-house engineering teams and factory floors across Bengaluru directly from our Wilson Garden coordination desk (560027) with commercial drills, grinders, complete hand-tool kits, aluminum ladders, digital multimeters, and workplace PPE safety helmets, gloves, goggles, vests, and footwear.',
    imageAlt:
      'Commercial hand tools, power drills, aluminum ladders, testing meters, and PPE safety gear supplied by Eagle GFS',
    galleryAlts: [
      'Commercial hand saws, coping saws, tenon saws, and pull saws supplied by Eagle GFS',
      'Heavy-duty claw hammers, ball-peen hammers, rubber mallets, and wrecking pry bars',
      'Forged wood chisels, cast block plane, wood rasps, and drawknife sets',
      'Stainless framing squares, combination squares, bubble spirit levels, chalk line, and tape measure',
      'Cordless drill drivers, impact drivers, hole saws, spade bits, and drill sets',
      'Compound miter saw, circular saw, reciprocating saw, and carbide saw blades',
      'Orbital jigsaw, oscillating multi-tool, and rotary detail tool for site work',
      'Plunge router, electric wood planer, belt sander, and orbital finishing sanders',
      'Steel F-clamps, cast G-clamps, bar pipe clamps, miter clamps, and spring clamps',
      'Leather carpenter tool belt, canvas tool tote, roll pouch, and heavy-duty toolbox',
    ],
    supplyBriefHeading: 'Engineering Toolkit & Safety PPE Readiness',
    supplyBriefSections: [
      {
        heading: 'Built for Daily Site Engineering Teams',
        body: 'Equip technicians with rugged cordless drills, insulated screwdrivers, wrench sets, and calibrated testing meters designed for continuous plant and building maintenance.',
      },
      {
        heading: 'Height Access & Protective Gear Together',
        body: 'Standardize ladder access safety and personal protective equipment across maintenance crews through consolidated bulk kits dispatched straight from Bengaluru.',
      },
    ],
    itemDescriptions: [
      'Industrial rotary drills, angle grinders, insulated screwdriver sets, combination wrenches, and carry-ready technician tool kits built for daily repair tasks.',
      'Heavy-duty non-slip aluminum A-frame step ladders, telescopic extension ladders, and rolling access platforms for safe overhead lighting and HVAC reach.',
      'Digital clamp meters, multimeters, non-contact voltage testers, laser distance gauges, and spirit levels for accurate diagnostic and civil checks.',
      'Protective hard hats, cut-resistant gloves, anti-fog safety goggles, reflective high-visibility vests, and steel-toe safety footwear for site compliance.',
    ],
  },
};

