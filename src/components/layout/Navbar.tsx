import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Lock,
  Menu,
  Moon,
  Package,
  Phone,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { Button, Container } from '@/components/ui';
import { PRODUCT_ICON_MAP, SERVICE_ICON_MAP } from '@/constants/serviceIcons';
import { getProductRoute, getServiceRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import { useTheme } from '@/store/themeContext';
import { cn } from '@/utils/cn';

type OpenMenu = 'materials' | 'services' | null;

function AnimatedNavWord({
  label,
  highlighted,
}: {
  label: string;
  highlighted: boolean;
  prefersReduced?: boolean;
}) {
  return (
    <span
      className={cn(
        'relative z-10 inline-flex items-center transition-colors duration-200',
        highlighted
          ? 'font-extrabold text-[#75540C] dark:text-[#F5E08E]'
          : 'font-bold text-[#182B49] dark:text-slate-100',
      )}
    >
      {label}
    </span>
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { content } = useSiteContent();
  const FACILITY_SERVICES = content.services;
  const PRODUCT_SUPPLY_CATEGORIES = content.products;
  const { pathname } = useLocation();
  const prefersReduced = Boolean(useReducedMotion());
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMaterialsOpen, setMobileMaterialsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileMaterialsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileMaterialsOpen(false);
  };

  return (
    <header
      onMouseLeave={() => setOpenMenu(null)}
      className={cn(
        'sticky top-0 z-40 border-b text-[#182B49] backdrop-blur-md transition-all duration-300 dark:text-white',
        isScrolled
          ? 'border-[#D4AF37]/35 bg-white/96 shadow-[0_10px_32px_rgba(24,43,73,0.12)] dark:bg-[#0D1627]/96'
          : 'border-[#D4AF37]/25 bg-white/90 dark:bg-[#0D1627]/90',
      )}
    >
      <Container className="relative flex h-[72px] min-w-0 items-center justify-between gap-2 lg:h-[76px] xl:gap-3 2xl:gap-4">
        {/* Left: Animated Gold-and-White Circular Emblem Logo + Company Lockup */}
        <Link
          to={ROUTES.HOME}
          onClick={closeAll}
          className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 xl:gap-3"
        >
          <motion.span
            whileHover={{ scale: 1.07, rotate: 4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-2 ring-[#D4AF37]/85 shadow-[0_2px_14px_rgba(212,175,55,0.34)] transition-shadow duration-300 group-hover:ring-[#F7E7A1] group-hover:shadow-[0_0_22px_rgba(245,224,142,0.5)] xl:h-11 xl:w-11"
          >
            <img
              src={content.photos.brandLogo}
              alt={`${content.brand.name} logo`}
              width={44}
              height={44}
              decoding="async"
              className="h-full w-full object-contain"
            />
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-18 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.6)_50%,transparent_100%)] transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
          </motion.span>
          <div className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-[var(--font-heading)] text-[16px] font-bold tracking-tight text-[#182B49] transition-colors group-hover:text-[#8A6811] xl:text-[18px] dark:text-white dark:group-hover:text-[#F5E08E]">
              {content.brand.name}
            </span>
            <span className="hidden truncate text-[9.5px] font-bold tracking-[0.12em] text-[#75540C] uppercase xl:block dark:text-[#F5E08E]">
              {content.brand.tagline}
            </span>
          </div>
        </Link>

        {/* Center Navigation Links with Smooth Highlighted Gold Letter Animation */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden min-w-0 items-center justify-center gap-0.5 [perspective:900px] lg:flex xl:gap-1.5 2xl:gap-2"
        >
          {(() => {
            const navItem3dClass =
              'relative inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0.5 xl:px-3 xl:text-[13.5px] 2xl:px-3.5 2xl:text-[14px]';
            const navPill = (id: string, isActive: boolean) => {
              const isHighlighted = isActive || hoveredNav === id;
              return (
                <>
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-highlight-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full border border-[#D4AF37]/80 bg-[linear-gradient(180deg,#FFFFFF_0%,#FFF8E7_58%,#F7E7A1_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-4px_rgba(24,43,73,0.2),0_3px_0_rgba(184,134,11,0.42)] dark:bg-[linear-gradient(180deg,#1F3659_0%,#182B49_60%,#111E33_100%)] dark:shadow-[inset_0_1px_0_rgba(245,224,142,0.22),0_8px_20px_-4px_rgba(0,0,0,0.48),0_3px_0_rgba(184,134,11,0.42)]"
                      aria-hidden="true"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="pointer-events-none absolute right-3 -bottom-1 left-3 h-[2.5px] rounded-full bg-[linear-gradient(90deg,#B8860B_0%,#F7E7A1_50%,#D4AF37_100%)] shadow-[0_0_10px_rgba(212,175,55,0.55)]"
                      aria-hidden="true"
                    />
                  )}
                </>
              );
            };

            const isHomeActive = pathname === ROUTES.HOME;
            const isAmcActive = pathname === ROUTES.AMC_SERVICES;
            const isServicesActive =
              pathname === ROUTES.SERVICES ||
              pathname.startsWith(`${ROUTES.SERVICES}/`) ||
              openMenu === 'services';
            const isMaterialsActive =
              pathname === ROUTES.PRODUCTS ||
              pathname.startsWith(`${ROUTES.PRODUCTS}/`) ||
              openMenu === 'materials';

            return (
              <>
                <Link
                  to={ROUTES.HOME}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    setOpenMenu(null);
                    setHoveredNav('home');
                  }}
                  className={navItem3dClass}
                >
                  {navPill('home', isHomeActive)}
                  <AnimatedNavWord
                    label="Home"
                    highlighted={isHomeActive || hoveredNav === 'home'}
                    prefersReduced={prefersReduced}
                  />
                </Link>

                {/* Services Dropdown + Direct Link */}
                <div
                  className={cn(navItem3dClass, 'relative gap-1')}
                  onMouseEnter={() => {
                    setOpenMenu('services');
                    setHoveredNav('services');
                  }}
                >
                  {navPill('services', isServicesActive)}
                  <Link
                    to={ROUTES.SERVICES}
                    onClick={closeAll}
                    className="relative z-10 inline-flex items-center"
                  >
                    <AnimatedNavWord
                      label="Services"
                      highlighted={isServicesActive || hoveredNav === 'services'}
                      prefersReduced={prefersReduced}
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((prev) => (prev === 'services' ? null : 'services'))
                    }
                    aria-expanded={openMenu === 'services'}
                    aria-label="Toggle individual service pages menu"
                    className="relative z-10 inline-flex cursor-pointer items-center p-0.5"
                  >
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        isServicesActive || hoveredNav === 'services'
                          ? 'text-[#8A6811] dark:text-[#F5E08E]'
                          : 'text-[#182B49] dark:text-slate-200',
                        openMenu === 'services' && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Materials Supply Dropdown + Direct Link */}
                <div
                  className={cn(navItem3dClass, 'relative gap-1')}
                  onMouseEnter={() => {
                    setOpenMenu('materials');
                    setHoveredNav('materials');
                  }}
                >
                  {navPill('materials', isMaterialsActive)}
                  <Link
                    to={ROUTES.PRODUCTS}
                    onClick={closeAll}
                    className="relative z-10 inline-flex items-center"
                  >
                    <AnimatedNavWord
                      label="Materials"
                      highlighted={isMaterialsActive || hoveredNav === 'materials'}
                      prefersReduced={prefersReduced}
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((prev) => (prev === 'materials' ? null : 'materials'))
                    }
                    aria-expanded={openMenu === 'materials'}
                    aria-label="Toggle individual material category pages menu"
                    className="relative z-10 inline-flex cursor-pointer items-center p-0.5"
                  >
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        isMaterialsActive || hoveredNav === 'materials'
                          ? 'text-[#8A6811] dark:text-[#F5E08E]'
                          : 'text-[#182B49] dark:text-slate-200',
                        openMenu === 'materials' && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <Link
                  to={ROUTES.AMC_SERVICES}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    setOpenMenu(null);
                    setHoveredNav('amc');
                  }}
                  className={navItem3dClass}
                >
                  {navPill('amc', isAmcActive)}
                  <AnimatedNavWord
                    label="AMC Services"
                    highlighted={isAmcActive || hoveredNav === 'amc'}
                    prefersReduced={prefersReduced}
                  />
                </Link>

                <Link
                  to={ROUTES.ABOUT}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    setOpenMenu(null);
                    setHoveredNav('about');
                  }}
                  className={navItem3dClass}
                >
                  {navPill('about', pathname === ROUTES.ABOUT)}
                  <AnimatedNavWord
                    label="About Us"
                    highlighted={pathname === ROUTES.ABOUT || hoveredNav === 'about'}
                    prefersReduced={prefersReduced}
                  />
                </Link>

                <Link
                  to={ROUTES.CONTACT}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    setOpenMenu(null);
                    setHoveredNav('contact');
                  }}
                  className={navItem3dClass}
                >
                  {navPill('contact', pathname === ROUTES.CONTACT)}
                  <AnimatedNavWord
                    label="Contact Us"
                    highlighted={pathname === ROUTES.CONTACT || hoveredNav === 'contact'}
                    prefersReduced={prefersReduced}
                  />
                </Link>

                <Link
                  to={ROUTES.ADMIN}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    setOpenMenu(null);
                    setHoveredNav('admin');
                  }}
                  className={cn(navItem3dClass, 'gap-1.5')}
                >
                  {navPill('admin', pathname === ROUTES.ADMIN)}
                  <Lock
                    className="relative z-10 h-3.5 w-3.5 text-[#8A6811] transition-colors dark:text-[#F5E08E]"
                    aria-hidden="true"
                  />
                  <AnimatedNavWord
                    label="Admin"
                    highlighted={pathname === ROUTES.ADMIN || hoveredNav === 'admin'}
                    prefersReduced={prefersReduced}
                  />
                </Link>
              </>
            );
          })()}
        </nav>

        {/* Right: Theme Toggle + Metallic Gold CTA */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#F8FAFC] text-[#8A6811] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] lg:h-9 lg:w-9 dark:bg-[#182B49] dark:text-[#F5E08E]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link to={ROUTES.CONTACT} onClick={closeAll} className="hidden sm:inline-flex">
            <Button
              size="sm"
              className="rounded-full px-3.5 font-bold whitespace-nowrap xl:px-5"
              leftIcon={<Phone className="h-3.5 w-3.5" />}
            >
              Get a Quote
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/40 bg-[#F8FAFC] text-[#182B49] transition-colors hover:border-[#B8860B] lg:hidden dark:bg-[#182B49] dark:text-white"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close-icon"
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Desktop Dropdown Panels — Clean Luxury Ivory Services & Materials List */}
        <AnimatePresence>
          {openMenu && (() => {
            const isServices = openMenu === 'services';
            const items = isServices
              ? FACILITY_SERVICES.map((service) => ({
                  id: service.id,
                  title: service.title,
                  to: getServiceRoute(service.id),
                  Icon: SERVICE_ICON_MAP[service.id] ?? Wrench,
                }))
              : PRODUCT_SUPPLY_CATEGORIES.map((cat) => ({
                  id: cat.id,
                  title: cat.title,
                  to: getProductRoute(cat.id),
                  Icon: PRODUCT_ICON_MAP[cat.id] ?? Package,
                }));

            return (
              <motion.div
                key={openMenu}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 10,
                        clipPath: 'inset(0 0 18% 0 round 0 0 24px 24px)',
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  clipPath: 'inset(0 0 0% 0 round 0 0 24px 24px)',
                }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 6,
                        transition: { duration: 0.14, ease: 'easeIn' },
                      }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-full left-1/2 z-50 w-[min(780px,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-b-[24px] border border-t-0 border-[#D4AF37]/45 bg-[#FFFCF4] text-[#182B49] shadow-[0_26px_60px_-14px_rgba(24,43,73,0.24)] dark:bg-[#0D1627] dark:text-white"
              >
                <div className="eg-gold-bar" aria-hidden="true" />

                <div className="p-4 sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/25 pb-2.5">
                    <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#8A6811] uppercase dark:text-[#F5E08E]">
                      {isServices
                        ? `All ${FACILITY_SERVICES.length} Facility Services`
                        : `All ${PRODUCT_SUPPLY_CATEGORIES.length} Supply Categories`}
                    </span>
                    <Link
                      to={isServices ? ROUTES.SERVICES : ROUTES.PRODUCTS}
                      onClick={closeAll}
                      className="eg-gold-underline inline-flex items-center gap-1 text-xs font-bold text-[#182B49] hover:text-[#8A6811] dark:text-[#F5E08E]"
                    >
                      <span>{isServices ? 'View All Services' : 'Browse All Materials'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid max-h-[64vh] grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, idx) => {
                      const ItemIcon = item.Icon;
                      return (
                        <motion.div
                          key={item.id}
                          initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: Math.min(idx * 0.018, 0.18),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            to={item.to}
                            onClick={closeAll}
                            className="group flex items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-200 hover:translate-x-1 hover:bg-[#FFF6DC] dark:hover:bg-white/[0.08]"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-white text-[#8A6811] transition-all duration-200 group-hover:scale-108 group-hover:border-[#B8860B] group-hover:bg-[linear-gradient(135deg,#D4AF37_0%,#F5E08E_50%,#B8860B_100%)] group-hover:text-[#182B49] dark:bg-[#182B49] dark:text-[#F5E08E]">
                                <ItemIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span className="truncate text-[13px] font-bold text-[#182B49] group-hover:text-[#8A6811] dark:text-white dark:group-hover:text-[#F5E08E]">
                                {item.title}
                              </span>
                            </div>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[#8A6811] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:text-[#F5E08E]"
                              aria-hidden="true"
                            />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="region"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#D4AF37]/25 bg-white pb-[max(1rem,var(--eg-safe-bottom))] lg:hidden dark:bg-[#0D1627]"
          >
            <Container className="flex flex-col gap-1 py-4">
              <Link
                to={ROUTES.HOME}
                onClick={closeAll}
                aria-current={pathname === ROUTES.HOME ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold transition-colors',
                  pathname === ROUTES.HOME
                    ? 'bg-[#FFF8E7] text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                    : 'text-[#334155] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                )}
              >
                Home
              </Link>

              {/* Mobile Expandable Individual Service Pages */}
              <div className="rounded-[var(--radius-sm)]">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={ROUTES.SERVICES}
                    onClick={closeAll}
                    aria-current={pathname === ROUTES.SERVICES ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-[44px] flex-1 items-center rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold transition-colors',
                      pathname === ROUTES.SERVICES ||
                        pathname.startsWith(`${ROUTES.SERVICES}/`)
                        ? 'bg-[#FFF8E7] text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                        : 'text-[#334155] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                    )}
                  >
                    Our Services ({FACILITY_SERVICES.length})
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    aria-controls="mobile-services-list"
                    aria-label="Expand individual service pages"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[#8A6811] hover:bg-[#FFF8E7] dark:text-[#F5E08E] dark:hover:bg-white/10"
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        mobileServicesOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div id="mobile-services-list" className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-[#D4AF37]/35 pl-3">
                    {FACILITY_SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        to={getServiceRoute(service.id)}
                        onClick={closeAll}
                        aria-current={pathname === getServiceRoute(service.id) ? 'page' : undefined}
                        className={cn(
                          'inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 py-2 text-xs font-medium transition-colors',
                          pathname === getServiceRoute(service.id)
                            ? 'bg-[#FFF8E7] font-semibold text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                            : 'text-[#475569] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                        )}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Expandable Individual Material Category Pages */}
              <div className="rounded-[var(--radius-sm)]">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={ROUTES.PRODUCTS}
                    onClick={closeAll}
                    aria-current={pathname === ROUTES.PRODUCTS ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-[44px] flex-1 items-center rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold transition-colors',
                      pathname === ROUTES.PRODUCTS ||
                        pathname.startsWith(`${ROUTES.PRODUCTS}/`)
                        ? 'bg-[#FFF8E7] text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                        : 'text-[#334155] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                    )}
                  >
                    Materials Supply ({PRODUCT_SUPPLY_CATEGORIES.length})
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMaterialsOpen((prev) => !prev)}
                    aria-expanded={mobileMaterialsOpen}
                    aria-controls="mobile-materials-list"
                    aria-label="Expand individual material category pages"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[#8A6811] hover:bg-[#FFF8E7] dark:text-[#F5E08E] dark:hover:bg-white/10"
                  >
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        mobileMaterialsOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {mobileMaterialsOpen && (
                  <div id="mobile-materials-list" className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-[#D4AF37]/35 pl-3">
                    {PRODUCT_SUPPLY_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={getProductRoute(cat.id)}
                        onClick={closeAll}
                        aria-current={pathname === getProductRoute(cat.id) ? 'page' : undefined}
                        className={cn(
                          'inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-2.5 py-2 text-xs font-medium transition-colors',
                          pathname === getProductRoute(cat.id)
                            ? 'bg-[#FFF8E7] font-semibold text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                            : 'text-[#475569] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                        )}
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: 'AMC Services', to: ROUTES.AMC_SERVICES },
                { label: 'About Us', to: ROUTES.ABOUT },
                { label: 'Contact Us', to: ROUTES.CONTACT },
                { label: 'Admin Login', to: ROUTES.ADMIN },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={closeAll}
                  aria-current={pathname === link.to ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-semibold transition-colors',
                    pathname === link.to
                      ? 'bg-[#FFF8E7] text-[#8A6811] dark:bg-white/10 dark:text-[#F5E08E]'
                      : 'text-[#334155] hover:bg-[#FFF8E7] hover:text-[#8A6811] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-[#F5E08E]',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link to={ROUTES.CONTACT} onClick={closeAll} className="mt-2">
                <Button
                  className="w-full rounded-full font-bold"
                  leftIcon={<Phone className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
              </Link>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
