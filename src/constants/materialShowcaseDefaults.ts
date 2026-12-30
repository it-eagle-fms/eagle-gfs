import materialCarpentryToolsShowcaseImg from '@/assets/images/material-carpentry-tools-showcase.webp';
import materialCutleryCrockeriesShowcaseImg from '@/assets/images/material-cutlery-crockeries-showcase.webp';
import materialElectricalsLightingShowcaseImg from '@/assets/images/material-electricals-lighting-showcase.webp';
import materialElectronicsMaterialsShowcaseImg from '@/assets/images/material-electronics-materials-showcase.webp';
import materialHardwarePaintingShowcaseImg from '@/assets/images/material-hardware-painting-showcase.webp';
import materialHousekeepingMaterialsShowcaseImg from '@/assets/images/material-housekeeping-materials-showcase.webp';
import materialOfficeEquipmentsShowcaseImg from '@/assets/images/material-office-equipments-showcase.webp';
import materialPantryMaterialsShowcaseImg from '@/assets/images/material-pantry-materials-showcase.webp';
import materialPlumbingSanitarywareShowcaseImg from '@/assets/images/material-plumbing-sanitaryware-showcase.webp';
import materialStationeryMaterialsShowcaseImg from '@/assets/images/material-stationery-materials-showcase.webp';
import materialToolsEquipmentShowcaseImg from '@/assets/images/material-tools-equipment-showcase.webp';

export interface MaterialShowcaseSlide {
  src: string;
  label: string;
  alt: string;
}

/**
 * Single signature showcase image per material category for default CMS state
 * and Hero Showroom Monolith, isolated from the larger gallery deck map for fast bundle loading.
 */
export const MATERIAL_SINGLE_SHOWCASE_MAP: Record<string, MaterialShowcaseSlide> = {
  'electricals-lightings': {
    src: materialElectricalsLightingShowcaseImg,
    label: 'Electricals & Lighting Materials',
    alt: 'Electricals and lighting materials display wall showcasing modular switches, MCB breakers, LED lamps, floodlights, and wiring coils supplied by Eagle GFS',
  },
  'plumbing-sanitaryware': {
    src: materialPlumbingSanitarywareShowcaseImg,
    label: 'Plumbing & Sanitaryware Materials',
    alt: 'Plumbing and sanitaryware 3D isometric showroom display showcasing commodes, urinals, shower assemblies, basins, CPVC pipes, brass valves, taps, and water meters supplied by Eagle GFS',
  },
  'carpentry-tools': {
    src: materialCarpentryToolsShowcaseImg,
    label: 'Carpentry & Woodwork Materials',
    alt: 'Carpentry and power/hand tools 3D isometric showroom display featuring drills, circular saws, planers, chisels, clamps, and workshop fasteners supplied by Eagle GFS',
  },
  'hardware-painting': {
    src: materialHardwarePaintingShowcaseImg,
    label: 'Hardware & Painting Materials',
    alt: 'Civil hardware and painting 3D isometric showroom display featuring paints, rollers, brushes, cement bags, ceramic tiles, granite samples, concrete mixer, and masonry tools supplied by Eagle GFS',
  },
  'cutlery-crockeries': {
    src: materialCutleryCrockeriesShowcaseImg,
    label: 'Cutlery & Crockeries Materials',
    alt: 'Cutlery and crockeries 3D isometric showroom display featuring porcelain dinnerware, teacups, glassware, gold-accented cutlery sets, and stainless canteenware supplied by Eagle GFS',
  },
  'housekeeping-materials': {
    src: materialHousekeepingMaterialsShowcaseImg,
    label: 'Housekeeping Materials',
    alt: 'Housekeeping equipment 3D isometric showroom display featuring stainless steel bins, color-coded wheeled bins, mop wringers, housekeeping trolleys, washroom dispensers, and tissue rolls supplied by Eagle GFS',
  },
  'office-equipments': {
    src: materialOfficeEquipmentsShowcaseImg,
    label: 'Office Equipments',
    alt: 'Office equipment 3D isometric showroom display featuring multifunction printers, paper shredders, laminators, projectors, whiteboards, desktop organizers, and biometric access terminals supplied by Eagle GFS',
  },
  'stationery-materials': {
    src: materialStationeryMaterialsShowcaseImg,
    label: 'Stationery Materials',
    alt: 'Stationery materials 3D isometric showroom display featuring pens, markers, copier paper, lever arch files, folders, sticky notes, staplers, and desk supplies supplied by Eagle GFS',
  },
  'pantry-materials': {
    src: materialPantryMaterialsShowcaseImg,
    label: 'Pantry Materials',
    alt: 'Pantry materials 3D isometric showroom display featuring bottled water dispensers, soft beverages, biscuits, snacks, tea and coffee canisters, cups, and insulated flasks supplied by Eagle GFS',
  },
  'electronics-materials': {
    src: materialElectronicsMaterialsShowcaseImg,
    label: 'Electronics Materials',
    alt: 'Electronics materials 3D isometric showroom display featuring monitors, desktops, laptops, printers, networking gear, and office appliances supplied by Eagle GFS',
  },
  'tools-equipment': {
    src: materialToolsEquipmentShowcaseImg,
    label: 'Tools & Equipment',
    alt: 'Safety equipment and industrial PPE 3D isometric showroom display featuring safety helmets, visors, harnesses, gloves, safety boots, first-aid kits, and fire extinguishers supplied by Eagle GFS',
  },
};
