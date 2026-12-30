import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import {
  ArrowRight,
  ClipboardCheck,
  HardHat,
  Package,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {
  gfsBgBoardroomWalnutImg,
  gfsBgReceptionOakImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { HeroVisual3DPanel } from '@/components/common/HeroVisual3DPanel';
import {
  Card,
  Container,
  RevealBlock,
  Section,
  StaggerGrid,
  StaggerItem,
} from '@/components/ui';
import { ManagingDirectorSection } from '@/features/home/ManagingDirectorSection';
import { AboutBoardroomShowcase } from '@/features/about/AboutBoardroomShowcase';
import { DedicatedTeamSection } from '@/features/about/DedicatedTeamSection';
import { ReachPresenceSection } from '@/features/about/ReachPresenceSection';
import { ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';

const CORE_VALUES = [
  {
    title: 'Trust & Accountability',
    description:
      'Transparent quotations, honest communication, and consistent follow-through on every maintenance schedule and delivery.',
    icon: ShieldCheck,
  },
  {
    title: 'Multi-Trade Expertise',
    description:
      'Skilled technicians across electrical, plumbing, carpentry, civil, fabrication, glass, vinyl, and hygiene services.',
    icon: Wrench,
  },
  {
    title: 'Workplace Safety',
    description:
      'Disciplined safety practices designed to protect people, visitors, and equipment inside active commercial and factory properties.',
    icon: HardHat,
  },
  {
    title: 'Unified GFS Coordination',
    description:
      'Single-point accountability combining Eagle GFS — Global Facility Solution Pvt. Ltd. maintenance services and wholesale commercial supply.',
    icon: ClipboardCheck,
  },
] as const;

export default function AboutPage() {
  usePageSeo({
    title: 'About Eagle GFS | Facility Management & Commercial Supply Partner',
    description:
      'Learn about Eagle GFS — Global Facility Solution Pvt. Ltd. Founded in Bengaluru in 2018, we deliver facility maintenance, AMC programs, and wholesale business supplies.',
    canonicalPath: ROUTES.ABOUT,
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: ROUTES.HOME },
      { name: 'About Us', path: ROUTES.ABOUT },
    ]),
  });
  const { content } = useSiteContent();

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-9 text-[#182B49] md:py-12 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={gfsBgBoardroomWalnutImg}
          tone="hero"
          priority
          dataPageBg="about-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="about" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'About Us' }]} className="mb-5" />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 text-[13px] font-semibold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  About Us
                </span>
                <span className="inline-flex items-center rounded-full border border-[#182B49]/15 bg-white/80 px-3.5 py-1 text-[13px] font-semibold text-[#334155] dark:border-[#D4AF37]/35 dark:bg-[#182B49] dark:text-slate-200">
                  {content.brand.name} — {content.brand.tagline}
                </span>
              </div>

              <h1 className="text-display text-[#182B49] uppercase dark:text-white">
                {content.pagesCopy.aboutTitle}{' '}
                <span className="eg-gold-text-light dark:eg-gold-text">
                  {content.pagesCopy.aboutHighlightedTitle}
                </span>
              </h1>

              <p className="text-body-lg mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
                {content.pagesCopy.aboutSubtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  to={ROUTES.SERVICES}
                  className="eg-btn-gold inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 text-[15px] sm:w-auto"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.PRODUCTS}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
                >
                  <span>View Materials</span>
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#182B49]/20 px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:text-[#8A6811] sm:w-auto dark:border-[#D4AF37]/40 dark:text-white dark:hover:text-[#F5E08E]"
                >
                  <Phone className="h-4 w-4 text-[#8A6811]" aria-hidden="true" />
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroVisual3DPanel variant="about" />
            </div>
          </div>

          {/* Full-Width Uncropped Eagle GFS Corporate Boardroom Showcase */}
          <AboutBoardroomShowcase />
        </Container>
      </section>

      {/* What We Do + Mission & Vision */}
      <Section
        eyebrow="Who We Are"
        title="Practical B2B Support Across Facility Care & Procurement"
        subtitle="Through Eagle GFS — Global Facility Solution Pvt. Ltd., businesses replace fragmented vendor management with reliable, organized service."
      >
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <StaggerItem>
            <Card hoverLift padding="lg" className="h-full">
            <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[#182B49] text-[#F5E08E] ring-1 ring-[#D4AF37]/40">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-h3 mt-4 text-[var(--text-heading)]">
              Integrated Facility Management
            </h2>
            <p className="text-body mt-2 text-[var(--text-body)]">
              Trained in-house technicians deliver scheduled preventive checks, urgent
              breakdown repairs, and commercial interior restoration tailored around your
              active business hours.
            </p>
          </Card>
          </StaggerItem>

          <StaggerItem>
            <Card hoverLift padding="lg" className="h-full">
            <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[#182B49] text-[#F5E08E] ring-1 ring-[#D4AF37]/40">
              <Package className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-h3 mt-4 text-[var(--text-heading)]">
              Wholesale Material Supply
            </h2>
            <p className="text-body mt-2 text-[var(--text-body)]">
              Backed by over 80 trusted manufacturing partners, we consolidate building
              spares, consumables, office essentials, and safety gear into scheduled bulk
              deliveries.
            </p>
          </Card>
          </StaggerItem>
        </StaggerGrid>

        {/* Verified Vision & Mission */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealBlock direction="right" distance={22}>
            <Card hoverLift padding="lg" className="h-full border-l-4 border-l-[#182B49] dark:bg-[#182B49]">
              <h3 className="text-h3 text-[#182B49] dark:text-white">Our Vision</h3>
              <p className="text-body mt-2 text-[var(--text-body)]">
                To earn lasting client trust by meeting every operational requirement with
                dependable quality, on-time execution, and clear budget transparency.
              </p>
            </Card>
          </RevealBlock>
          <RevealBlock direction="left" distance={22} delay={0.08}>
            <Card hoverLift padding="lg" className="h-full border-l-4 border-l-[#D4AF37] dark:bg-[#182B49]">
              <h3 className="text-h3 text-[#182B49] dark:text-white">Our Mission</h3>
              <p className="text-body mt-2 text-[var(--text-body)]">
                To be a complete service and procurement partner for Indian businesses by
                continuously strengthening our products, processes, and technical workforce.
              </p>
            </Card>
          </RevealBlock>
        </div>

        {/* Core Values Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val) => {
            const ValueIcon = val.icon;
            return (
              <Card key={val.title} hoverLift padding="md" className="h-full border-t-[3px] border-t-[#D4AF37]">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#182B49] text-[#F5E08E]">
                  <ValueIcon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="text-body mt-3 font-bold text-[var(--text-heading)]">
                  {val.title}
                </h3>
                <p className="text-caption mt-1.5 leading-relaxed text-[var(--text-muted)]">
                  {val.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Founder & Managing Director Profile */}
        <div className="mt-8 sm:mt-10">
          <ManagingDirectorSection />
        </div>

        {/* Dedicated Leadership & Operations Team */}
        <div className="mt-10 sm:mt-14">
          <DedicatedTeamSection />
        </div>
      </Section>

      {/* Our Reach & Presence Across India */}
      <ReachPresenceSection />

      {/* Bottom CTA */}
      <Section
        surface="muted"
        backdrop={
          <CorporateSectionBackdrop
            imageSrc={gfsBgReceptionOakImg}
            tone="muted"
            dataPageBg="about-cta"
          />
        }
      >
        <RevealBlock className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-h2 text-[var(--text-heading)]">
              Need Maintenance Support or a Materials Quote?
            </h2>
            <p className="text-body-lg mt-2 text-[var(--text-muted)]">
              Reach out to {content.brand.name} to request a free site visit or discuss your
              building requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={ROUTES.CONTACT}
              className="eg-btn-gold inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] px-6 text-[15px]"
            >
              Schedule a Free Site Visit
            </Link>
            <a
              href={`tel:${content.phoneHref}`}
              className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] border border-[#182B49]/20 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] dark:border-[#D4AF37]/40 dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
            >
              <Phone className="h-4 w-4 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
              <span>{content.phone}</span>
            </a>
          </div>
        </RevealBlock>
      </Section>
    </div>
  );
}
