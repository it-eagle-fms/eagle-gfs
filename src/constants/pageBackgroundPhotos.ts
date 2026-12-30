import gfsBgBoardroomWalnutImg from '@/assets/images/gfs-bg-boardroom-walnut.webp';
import gfsBgDeskFlatlayImg from '@/assets/images/gfs-bg-desk-flatlay.webp';
import gfsBgGlassOperationsImg from '@/assets/images/gfs-bg-glass-operations.webp';
import gfsBgLobbyNavyImg from '@/assets/images/gfs-bg-lobby-navy.webp';
import gfsBgReceptionOakImg from '@/assets/images/gfs-bg-reception-oak.webp';
import gfsBgStudioWorkstationsImg from '@/assets/images/gfs-bg-studio-workstations.webp';

export {
  gfsBgBoardroomWalnutImg,
  gfsBgDeskFlatlayImg,
  gfsBgGlassOperationsImg,
  gfsBgLobbyNavyImg,
  gfsBgReceptionOakImg,
  gfsBgStudioWorkstationsImg,
};

export interface CorporateBgScene {
  id: string;
  src: string;
  label: string;
  position: string;
}

/**
 * Full 6-photo Eagle GFS branded architectural suite converted to optimized WebP.
 * Sequenced per route so every page opens with its contextual flagship space and
 * smoothly merges through all 6 corporate scenes as the visitor scrolls.
 */
export const GFS_BG_COLLECTION: readonly CorporateBgScene[] = [
  {
    id: 'reception-oak',
    src: gfsBgReceptionOakImg,
    label: 'Global Facility Solution Oak Timber Reception & Eagle Crest Lobby',
    position: 'center center',
  },
  {
    id: 'lobby-navy',
    src: gfsBgLobbyNavyImg,
    label: 'Curved Navy & Backlit Walnut Global Facility Solution Corporate Lobby',
    position: 'center center',
  },
  {
    id: 'boardroom-walnut',
    src: gfsBgBoardroomWalnutImg,
    label: 'Walnut Executive Boardroom with Golden Eagle Crest & City Skyline',
    position: 'center center',
  },
  {
    id: 'desk-flatlay',
    src: gfsBgDeskFlatlayImg,
    label: 'Executive Facility Planning Desk with Global Facility Solution Ledger',
    position: 'center center',
  },
  {
    id: 'studio-workstations',
    src: gfsBgStudioWorkstationsImg,
    label: 'Navy Acoustic Wall Operations Studio & Modern Corporate Workstations',
    position: 'center center',
  },
  {
    id: 'glass-operations',
    src: gfsBgGlassOperationsImg,
    label: 'Frosted Glass Global Facility Solution Crest & Multi-Display Command Desk',
    position: 'center center',
  },
] as const;

const SCENE_MAP: Record<string, CorporateBgScene> = Object.fromEntries(
  GFS_BG_COLLECTION.map((scene) => [scene.id, scene]),
);

const ROUTE_ORDER_MAP: Record<string, readonly string[]> = {
  home: [
    'reception-oak',
    'lobby-navy',
    'boardroom-walnut',
    'glass-operations',
    'studio-workstations',
    'desk-flatlay',
  ],
  about: [
    'boardroom-walnut',
    'reception-oak',
    'lobby-navy',
    'glass-operations',
    'desk-flatlay',
    'studio-workstations',
  ],
  services: [
    'lobby-navy',
    'glass-operations',
    'reception-oak',
    'studio-workstations',
    'boardroom-walnut',
    'desk-flatlay',
  ],
  products: [
    'studio-workstations',
    'desk-flatlay',
    'lobby-navy',
    'reception-oak',
    'glass-operations',
    'boardroom-walnut',
  ],
  amc: [
    'glass-operations',
    'lobby-navy',
    'boardroom-walnut',
    'studio-workstations',
    'reception-oak',
    'desk-flatlay',
  ],
  blog: [
    'desk-flatlay',
    'boardroom-walnut',
    'glass-operations',
    'reception-oak',
    'studio-workstations',
    'lobby-navy',
  ],
  contact: [
    'reception-oak',
    'glass-operations',
    'boardroom-walnut',
    'lobby-navy',
    'desk-flatlay',
    'studio-workstations',
  ],
  admin: [
    'desk-flatlay',
    'glass-operations',
    'studio-workstations',
    'boardroom-walnut',
    'lobby-navy',
    'reception-oak',
  ],
};

function resolveRouteBucket(pathname: string): keyof typeof ROUTE_ORDER_MAP {
  if (pathname === '/' || pathname === '') return 'home';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/services')) return 'services';
  if (pathname.startsWith('/products')) return 'products';
  if (pathname.startsWith('/amc-services')) return 'amc';
  if (pathname.startsWith('/blog')) return 'blog';
  if (pathname.startsWith('/contact')) return 'contact';
  if (pathname.startsWith('/admin') || pathname.startsWith('/enquiries')) return 'admin';
  return 'home';
}

/**
 * Returns all 6 corporate GFS background scenes ordered specifically for the active page.
 */
export function getRoutePageBgSequence(pathname: string): CorporateBgScene[] {
  const bucket = resolveRouteBucket(pathname);
  const ids = ROUTE_ORDER_MAP[bucket] ?? ROUTE_ORDER_MAP.home;
  return ids.map((id) => SCENE_MAP[id]).filter(Boolean);
}
