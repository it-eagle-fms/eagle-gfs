import { ROUTES } from '@/routes/paths';

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'Our Services', to: ROUTES.SERVICES },
  { label: 'Materials Supply', to: ROUTES.PRODUCTS },
  { label: 'Contact Us', to: ROUTES.CONTACT },
];
