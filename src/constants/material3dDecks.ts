import aboutCorporateTeamImg from '@/assets/images/about-corporate-team.webp';
import aboutHospitalityDiningImg from '@/assets/images/about-hospitality-dining.webp';
import aboutMaterialDispatchImg from '@/assets/images/about-material-dispatch.webp';
import amcUpsInverterImg from '@/assets/images/amc-ups-inverter.webp';
import carpGridJoineryChiselImg from '@/assets/images/carp-grid-joinery-chisel.webp';
import carpGridReceptionWoodImg from '@/assets/images/carp-grid-reception-wood.webp';
import carpGridTimberTrussImg from '@/assets/images/carp-grid-timber-truss.webp';
import chairGridCommDeskImg from '@/assets/images/chair-grid-comm-desk.webp';
import chairGridErgoArmrestImg from '@/assets/images/chair-grid-ergo-armrest.webp';
import chairGridExecBoardroomImg from '@/assets/images/chair-grid-exec-boardroom.webp';
import chairGridInstClassroomImg from '@/assets/images/chair-grid-inst-classroom.webp';
import chairGridInstSteamImg from '@/assets/images/chair-grid-inst-steam.webp';
import chairGridUpholsteryExtractImg from '@/assets/images/chair-grid-upholstery-extract.webp';
import fabGridCncMachineImg from '@/assets/images/fab-grid-cnc-machine.webp';
import fabGridSteelPantryImg from '@/assets/images/fab-grid-steel-pantry.webp';
import fabGridSteelShelfImg from '@/assets/images/fab-grid-steel-shelf.webp';
import glassGridAcousticWallImg from '@/assets/images/glass-grid-acoustic-wall.webp';
import glassGridLacqueredCounterImg from '@/assets/images/glass-grid-lacquered-counter.webp';
import { MATERIAL_SINGLE_SHOWCASE_MAP } from '@/constants/materialShowcaseDefaults';

export { MATERIAL_SINGLE_SHOWCASE_MAP };
import materialCutleryPlatesImg from '@/assets/images/material-cutlery-plates.webp';
import materialElectronicsGearImg from '@/assets/images/material-electronics-gear.webp';
import materialHousekeepingKitImg from '@/assets/images/material-housekeeping-kit.webp';
import materialPaintingHardwareImg from '@/assets/images/material-painting-hardware.webp';
import materialPantryEssentialsImg from '@/assets/images/material-pantry-essentials.webp';
import materialStationerySuppliesImg from '@/assets/images/material-stationery-supplies.webp';
import materialToolsKitImg from '@/assets/images/material-tools-kit.webp';
import paintGridEpoxyFloorImg from '@/assets/images/paint-grid-epoxy-floor.webp';
import paintGridTextureSandImg from '@/assets/images/paint-grid-texture-sand.webp';
import paintGridVenetianMarbleImg from '@/assets/images/paint-grid-venetian-marble.webp';
import plumbGridBlueValveImg from '@/assets/images/plumb-grid-blue-valve.webp';
import plumbGridBoosterTanksImg from '@/assets/images/plumb-grid-booster-tanks.webp';
import plumbGridVerticalPumpsImg from '@/assets/images/plumb-grid-vertical-pumps.webp';
import productCarpentryMaterialsImg from '@/assets/images/product-carpentry-materials.webp';
import productCircuitBreakersImg from '@/assets/images/product-circuit-breakers.webp';
import productLedLightingImg from '@/assets/images/product-led-lighting.webp';
import productOfficeEquipmentsImg from '@/assets/images/product-office-equipments.webp';
import productPlumbingSanitarywareImg from '@/assets/images/product-plumbing-sanitaryware.webp';
import productSwitchgearTestersImg from '@/assets/images/product-switchgear-testers.webp';
import restroomGridSmartDispenserImg from '@/assets/images/restroom-grid-smart-dispenser.webp';
import serviceFabricationRackImg from '@/assets/images/service-fabrication-rack.webp';
import serviceWeldingArcImg from '@/assets/images/service-welding-arc.webp';
import svcGridSchneiderDbImg from '@/assets/images/svc-grid-schneider-db.webp';
import svcGridSpdPanelImg from '@/assets/images/svc-grid-spd-panel.webp';
import svcGridVfdDrivesImg from '@/assets/images/svc-grid-vfd-drives.webp';
import vinylGridCounterProtectImg from '@/assets/images/vinyl-grid-counter-protect.webp';

export interface Material3DDeckSlide {
  src: string;
  label: string;
  alt: string;
}

export interface MaterialStageTheme {
  accentHex: string;
  secondaryHex: string;
  badgeText: string;
  glowGradient: string;
  plateBg: string;
  surfaceTint: string;
}

export const MATERIAL_STAGE_THEMES: Record<string, MaterialStageTheme> = {
  'electricals-lightings': {
    accentHex: '#1D4ED8',
    secondaryHex: '#D97706',
    badgeText: 'Electricals & Illumination',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(29,78,216,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(217,119,6,0.14), transparent 52%)',
    plateBg: 'rgba(29, 78, 216, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #F4F7FF 52%, #FFF9EB 100%)',
  },
  'plumbing-sanitaryware': {
    accentHex: '#0284C7',
    secondaryHex: '#0D9488',
    badgeText: 'Plumbing & Hydro Systems',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(2,132,199,0.17), transparent 55%), radial-gradient(circle at 18% 82%, rgba(13,148,136,0.14), transparent 52%)',
    plateBg: 'rgba(2, 132, 199, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #F0F9FF 52%, #F0FDFA 100%)',
  },
  'carpentry-tools': {
    accentHex: '#B45309',
    secondaryHex: '#78350F',
    badgeText: 'Architectural Millwork',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(180,83,9,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(212,175,55,0.16), transparent 52%)',
    plateBg: 'rgba(180, 83, 9, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBEB 52%, #FDF6EC 100%)',
  },
  'hardware-painting': {
    accentHex: '#C2410C',
    secondaryHex: '#BE123C',
    badgeText: 'Surface Finishes & Civil',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(194,65,12,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(190,18,60,0.12), transparent 52%)',
    plateBg: 'rgba(194, 65, 12, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #FFF7ED 52%, #FFF1F2 100%)',
  },
  'cutlery-crockeries': {
    accentHex: '#9F1239',
    secondaryHex: '#B8860B',
    badgeText: 'Executive Dining & Pantryware',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(159,18,57,0.14), transparent 55%), radial-gradient(circle at 18% 82%, rgba(212,175,55,0.18), transparent 52%)',
    plateBg: 'rgba(159, 18, 57, 0.12)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #FFF5F7 52%, #FCF8EE 100%)',
  },
  'housekeeping-materials': {
    accentHex: '#047857',
    secondaryHex: '#0284C7',
    badgeText: 'Commercial Hygiene Supply',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(4,120,87,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(2,132,199,0.14), transparent 52%)',
    plateBg: 'rgba(4, 120, 87, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #ECFDF5 52%, #F0F9FF 100%)',
  },
  'office-equipments': {
    accentHex: '#4338CA',
    secondaryHex: '#1E293B',
    badgeText: 'Workspace Infrastructure',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(67,56,202,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(212,175,55,0.14), transparent 52%)',
    plateBg: 'rgba(67, 56, 202, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #EEF2FF 52%, #F8FAFC 100%)',
  },
  'stationery-materials': {
    accentHex: '#2563EB',
    secondaryHex: '#7C3AED',
    badgeText: 'Admin & Stationery Suites',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(37,99,235,0.16), transparent 55%), radial-gradient(circle at 18% 82%, rgba(124,58,237,0.13), transparent 52%)',
    plateBg: 'rgba(37, 99, 235, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 52%, #F5F3FF 100%)',
  },
  'pantry-materials': {
    accentHex: '#9A3412',
    secondaryHex: '#CA8A04',
    badgeText: 'Breakroom & Refreshments',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(154,52,18,0.15), transparent 55%), radial-gradient(circle at 18% 82%, rgba(202,138,4,0.15), transparent 52%)',
    plateBg: 'rgba(154, 52, 18, 0.13)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #FFF7ED 52%, #FEFCE8 100%)',
  },
  'electronics-materials': {
    accentHex: '#0E7490',
    secondaryHex: '#3730A3',
    badgeText: 'Power & IT Equipment',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(14,116,144,0.17), transparent 55%), radial-gradient(circle at 18% 82%, rgba(55,48,163,0.14), transparent 52%)',
    plateBg: 'rgba(14, 116, 144, 0.14)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #ECFEFF 52%, #EEF2FF 100%)',
  },
  'tools-equipment': {
    accentHex: '#B91C1C',
    secondaryHex: '#334155',
    badgeText: 'Engineering & Safety Tools',
    glowGradient: 'radial-gradient(circle at 82% 18%, rgba(185,28,28,0.15), transparent 55%), radial-gradient(circle at 18% 82%, rgba(51,65,85,0.14), transparent 52%)',
    plateBg: 'rgba(185, 28, 28, 0.13)',
    surfaceTint: 'linear-gradient(155deg, #FFFFFF 0%, #FEF2F2 52%, #F8FAFC 100%)',
  },
};

/**
 * Distinct hero background photography for each of the 11 material categories
 * (kept separate from card and marquee product photos so zero images repeat).
 */
export const MATERIAL_HERO_BACKDROP_MAP: Record<string, string> = {
  'electricals-lightings': svcGridSchneiderDbImg,
  'plumbing-sanitaryware': plumbGridVerticalPumpsImg,
  'carpentry-tools': carpGridTimberTrussImg,
  'hardware-painting': paintGridVenetianMarbleImg,
  'cutlery-crockeries': glassGridLacqueredCounterImg,
  'housekeeping-materials': chairGridInstSteamImg,
  'office-equipments': chairGridExecBoardroomImg,
  'stationery-materials': glassGridAcousticWallImg,
  'pantry-materials': vinylGridCounterProtectImg,
  'electronics-materials': svcGridVfdDrivesImg,
  'tools-equipment': fabGridCncMachineImg,
};

/**
 * Three unique, non-repeated showcase slides per material category displayed inside
 * the interactive Hero 3D Orbital Stage (completely distinct from PRODUCT_GALLERY_MAP).
 */
export const MATERIAL_3D_DECK_MAP: Record<string, readonly Material3DDeckSlide[]> = {
  'electricals-lightings': [
    {
      src: productCircuitBreakersImg,
      label: 'MCB & Switchgear Spares',
      alt: 'Commercial MCB circuit breakers and distribution components supplied by Eagle GFS',
    },
    {
      src: productLedLightingImg,
      label: 'Workspace LED Luminaires',
      alt: 'Architectural and commercial LED lighting assemblies for office floors',
    },
    {
      src: productSwitchgearTestersImg,
      label: 'Testing & Diagnostics Gear',
      alt: 'Electrical testing meters and facility maintenance instruments',
    },
  ],
  'plumbing-sanitaryware': [
    {
      src: productPlumbingSanitarywareImg,
      label: 'Sensor & Brass Assemblies',
      alt: 'Commercial washroom fixtures, brass valves, and sensor tap spares',
    },
    {
      src: plumbGridBlueValveImg,
      label: 'High-Pressure Control Valves',
      alt: 'Industrial butterfly and gate valve manifold installation',
    },
    {
      src: plumbGridBoosterTanksImg,
      label: 'Hydro-Pneumatic Booster Units',
      alt: 'Commercial booster tanks and utility water pressure lines',
    },
  ],
  'carpentry-tools': [
    {
      src: productCarpentryMaterialsImg,
      label: 'Woodwork & Joinery Kit',
      alt: 'Timber boards, hinges, laminates, and carpentry hardware assortment',
    },
    {
      src: carpGridJoineryChiselImg,
      label: 'Precision Chisel & Fitment',
      alt: 'Fine mortise joinery and cabinet hardware fitting tools',
    },
    {
      src: carpGridReceptionWoodImg,
      label: 'Custom Timber Panelling',
      alt: 'Commercial reception wood panelling and architectural millwork',
    },
  ],
  'hardware-painting': [
    {
      src: materialPaintingHardwareImg,
      label: 'Coatings & Finish Tools',
      alt: 'Commercial emulsions, primers, rollers, and site hardware supplies',
    },
    {
      src: paintGridEpoxyFloorImg,
      label: 'Industrial Epoxy Coatings',
      alt: 'High-build self-leveling epoxy coating finish for warehouses and plants',
    },
    {
      src: paintGridTextureSandImg,
      label: 'Textured Facade Systems',
      alt: 'Weather-resistant exterior texture coatings and finishing trowels',
    },
  ],
  'cutlery-crockeries': [
    {
      src: materialCutleryPlatesImg,
      label: 'Executive Dining Ware',
      alt: 'Commercial porcelain dinnerware and stainless cutlery assortment',
    },
    {
      src: aboutHospitalityDiningImg,
      label: 'Hospitality Table Presentation',
      alt: 'Banquet and executive cafeteria table setup with fine crockery',
    },
    {
      src: fabGridSteelPantryImg,
      label: 'SS Pantry Counterware',
      alt: 'Heavy-duty stainless steel pantry service counters and prep tables',
    },
  ],
  'housekeeping-materials': [
    {
      src: materialHousekeepingKitImg,
      label: 'Commercial Cleaning Pack',
      alt: 'Floor care chemicals, microfibre mops, and janitorial kit',
    },
    {
      src: restroomGridSmartDispenserImg,
      label: 'Touchless Hygiene Dispensers',
      alt: 'Automated washroom soap and paper towel dispensers for high-traffic sites',
    },
    {
      src: chairGridUpholsteryExtractImg,
      label: 'Deep Surface Care Tools',
      alt: 'Commercial extraction nozzles and carpet care maintenance consumables',
    },
  ],
  'office-equipments': [
    {
      src: productOfficeEquipmentsImg,
      label: 'Workstation Tech & Gear',
      alt: 'Office shredders, presentation boards, and ergonomic desk accessories',
    },
    {
      src: chairGridErgoArmrestImg,
      label: 'Modular Chair Components',
      alt: 'Adjustable armrests, gas lifts, and workstation chair spares',
    },
    {
      src: chairGridCommDeskImg,
      label: 'Corporate Bay Layouts',
      alt: 'Equipped modern corporate workstations and seating bays',
    },
  ],
  'stationery-materials': [
    {
      src: materialStationerySuppliesImg,
      label: 'Monthly Admin Bundle',
      alt: 'Corporate copier paper, pens, binders, and desk organizers',
    },
    {
      src: chairGridInstClassroomImg,
      label: 'Institutional & Training Prep',
      alt: 'Organized conference and training room desk stationery provisioning',
    },
    {
      src: aboutCorporateTeamImg,
      label: 'Coordinated Desk Replenishment',
      alt: 'Admin operations teams supported with scheduled monthly stationery kits',
    },
  ],
  'pantry-materials': [
    {
      src: materialPantryEssentialsImg,
      label: 'Pantry Beverage & Snack Pack',
      alt: 'Bulk corporate coffee, tea, disposables, and breakroom essentials',
    },
    {
      src: fabGridSteelShelfImg,
      label: 'Racked Pantry Storage',
      alt: 'Hygienic stainless steel dry-store pantry shelving setup',
    },
    {
      src: aboutMaterialDispatchImg,
      label: 'Scheduled Bulk Dispatch',
      alt: 'Consolidated monthly pallet and carton deliveries from Bengaluru hub',
    },
  ],
  'electronics-materials': [
    {
      src: materialElectronicsGearImg,
      label: 'IT & Utility Hardware Kit',
      alt: 'Commercial monitors, UPS units, cables, and office electronics',
    },
    {
      src: svcGridSpdPanelImg,
      label: 'Surge & Power Protection',
      alt: 'Industrial SPD panels and sensitive IT load protection hardware',
    },
    {
      src: amcUpsInverterImg,
      label: 'Backup UPS Systems',
      alt: 'Rack-mounted commercial UPS and clean power backup units',
    },
  ],
  'tools-equipment': [
    {
      src: materialToolsKitImg,
      label: 'Engineering & Trade Toolbox',
      alt: 'Industrial hand tools, fasteners, and technician safety kits',
    },
    {
      src: serviceFabricationRackImg,
      label: 'Heavy Workshop Storage',
      alt: 'Heavy-duty industrial steel racking and fabrication shop fixtures',
    },
    {
      src: serviceWeldingArcImg,
      label: 'Site Maintenance Readiness',
      alt: 'Technician welding gear, PPE, and fabrication support tools',
    },
  ],
};
