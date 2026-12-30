import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  gfsBgGlassOperationsImg,
  gfsBgLobbyNavyImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import {
  Button,
  Container,
  Input,
  Modal,
  RevealBlock,
  Section,
  Textarea,
} from '@/components/ui';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { type FacilityService } from '@/constants/servicesData';
import { buildAbsoluteUrl, buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import { useSiteContent } from '@/store/siteContentContext';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';
import { AnimatedHeroTitle } from '@/features/home/AnimatedHeroTitle';
import { ClientTrustShowcase } from '@/features/home/ClientTrustShowcase';
import { EagleGroupsIntroSection } from '@/features/home/EagleGroupsIntroSection';
import { WhyChoose3DMatrix } from '@/features/home/WhyChoose3DMatrix';
import {
  FacilityShowcaseSlider,
  MobileFacilityHeroCard,
} from '@/features/home/FacilityShowcaseSlider';
import { TRUST_BADGES } from '@/features/home/homeData';
import { ROUTES } from '@/routes/paths';
import { downloadCompanyBrochure } from '@/utils/brochureGenerator';

const TRUST_ICONS = [Wrench, Package, Users, ShieldCheck];

export default function HomePage() {
  usePageSeo({
    title: 'Facility Management Company in Bangalore | Eagle GFS',
    description:
      'Reliable facility management company in Bangalore. Eagle GFS handles office maintenance, AMCs, and bulk material supply from Wilson Garden.',
    canonicalPath: ROUTES.HOME,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Eagle GFS — Global Facility Solution Pvt. Ltd.',
        url: buildAbsoluteUrl('/'),
      },
      buildBreadcrumbJsonLd([{ name: 'Home', path: ROUTES.HOME }]),
    ],
  });

  const { content } = useSiteContent();
  const FACILITY_SERVICES = content.services;
  const [activeModal, setActiveModal] = useState<'quote' | 'visit' | null>(null);
  const [selectedService, setSelectedService] = useState<FacilityService>(
    FACILITY_SERVICES[0],
  );
  const [submittedType, setSubmittedType] = useState<'quote' | 'visit' | null>(null);
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);
  const [modalDelivery, setModalDelivery] = useState<InquiryDeliveryResult | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);

  const handleOpenServiceQuote = (serviceId: string) => {
    const match = FACILITY_SERVICES.find((service) => service.id === serviceId);
    if (match) {
      setSelectedService(match);
    }
    setSubmittedType(null);
    setModalDelivery(null);
    setModalError(null);
    setActiveModal('quote');
  };

  const handleOpenSiteVisit = () => {
    setSubmittedType(null);
    setModalDelivery(null);
    setModalError(null);
    setActiveModal('visit');
  };

  const closeModal = () => {
    setActiveModal(null);
    setSubmittedType(null);
    setModalDelivery(null);
    setModalError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isModalSubmitting) return;
    const data = new FormData(event.currentTarget);
    const fullName = String(data.get('fullName') ?? '').trim();
    const companyName = String(data.get('companyName') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const details = String(data.get('details') ?? '').trim();
    if (fullName.length < 2 || !details) {
      setModalError('Please enter your name and project details.');
      return;
    }
    if (!isValidPhone(phone)) {
      setModalError('Please enter a valid 10–15 digit Indian or international phone number.');
      return;
    }
    if (!isValidEmail(email)) {
      setModalError('Please enter a valid email address.');
      return;
    }
    const intent = activeModal === 'visit' ? 'visit' : 'quote';
    setModalError(null);
    setIsModalSubmitting(true);
    const result = await dispatchInquiry(
      {
        source: 'HomePageModal',
        intent,
        name: fullName,
        company: companyName || undefined,
        phone,
        email,
        category: activeModal === 'quote' ? selectedService.title : 'Free Site Visit',
        details,
      },
      content.phoneHref,
      content.email,
    );
    setIsModalSubmitting(false);
    if (result.status === 'error') {
      setModalError(result.errorMessage ?? 'Unable to submit right now.');
      return;
    }
    setModalDelivery(result);
    setSubmittedType(activeModal);
  };

  return (
    <>
      {/* 1. Hero Section With 3D-Depth Animated Showcase */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/60 text-[#182B49] dark:bg-[#0D1627]/65 dark:text-white">
        <FacilityShowcaseSlider onSelectService={handleOpenServiceQuote} />

        <Container className="relative z-20 py-8 sm:py-12 lg:py-16">
          <div className="max-w-2xl rounded-[var(--radius-lg)] bg-white/85 p-3 shadow-[0_12px_30px_rgba(24,43,73,0.08)] backdrop-blur-xs sm:p-4 lg:max-w-[540px] lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none dark:bg-[#111E33]/88 dark:lg:bg-transparent">
            <AnimatedHeroTitle />

            <p className="text-body-lg mt-5 max-w-xl text-slate-700 dark:text-slate-300">
              {content.heroSubtitle}
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to={ROUTES.SERVICES}
                className="eg-btn-gold group inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 text-[15px] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
              >
                <span>Explore Facility Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={handleOpenSiteVisit}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white/90 px-6 text-[15px] font-semibold text-[#182B49] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
              >
                <span>Request a Free Site Visit</span>
              </button>
            </div>

            <MobileFacilityHeroCard onSelectService={handleOpenServiceQuote} />

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
              <Link
                to={ROUTES.PRODUCTS}
                className="eg-gold-underline inline-flex items-center gap-1.5 text-[#75540C] dark:text-[#F5E08E]"
              >
                <span>Materials Supply</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.AMC_SERVICES}
                className="eg-gold-underline inline-flex items-center gap-1.5 text-[#334155] hover:text-[#8A6811] dark:text-slate-200 dark:hover:text-[#F5E08E]"
              >
                <MapPin className="h-4 w-4 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                <span>AMC Services</span>
              </Link>
              <a
                href={`tel:${content.phoneHref}`}
                className="eg-gold-underline inline-flex items-center gap-1.5 text-[#334155] hover:text-[#8A6811] dark:text-slate-200 dark:hover:text-[#F5E08E]"
              >
                <Phone className="h-4 w-4 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                <span>{content.phone}</span>
              </a>
              <button
                type="button"
                onClick={downloadCompanyBrochure}
                className="eg-gold-underline inline-flex cursor-pointer items-center gap-1.5 text-[#334155] hover:text-[#75540C] dark:text-slate-200 dark:hover:text-[#F5E08E]"
              >
                <FileDown className="h-4 w-4 text-[#75540C] dark:text-[#F5E08E]" aria-hidden="true" />
                <span>Brochure</span>
              </button>
            </div>

            {/* 3D Tilt Key Highlights Bar — Immediately Visible Above the Fold */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 lg:max-w-2xl">
              {TRUST_BADGES.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <div key={item.id}>
                    <Tilt3DCard maxTilt={5}>
                      <div className="group flex items-start gap-3 rounded-[var(--radius-md)] border border-[#D4AF37]/35 bg-white/95 px-4 py-3.5 shadow-[0_8px_24px_rgba(24,43,73,0.08)] transition-colors duration-200 hover:border-[#D4AF37] dark:bg-[#182B49]/95">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[#FFF8E7] text-[#8A6811] ring-1 ring-[#D4AF37]/35 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 dark:bg-[#111E33] dark:text-[#F5E08E]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-small font-semibold text-[#182B49] dark:text-white">
                            {item.title}
                          </p>
                          <p className="text-caption text-slate-600 dark:text-slate-300">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Company Intro + KPIs + Core Pillars */}
      <EagleGroupsIntroSection />

      {/* 3. Why Choose Eagle GFS (Clean 3D-Tilt Grid) */}
      <div className="eg-gold-bar" aria-hidden="true" />
      <Section
        id="why-choose-us"
        surface="muted"
        className="[content-visibility:auto] [contain-intrinsic-size:auto_520px]"
        backdrop={
          <CorporateSectionBackdrop
            imageSrc={gfsBgGlassOperationsImg}
            tone="muted"
            dataPageBg="home-why"
          />
        }
        eyebrow={content.homeCopy.whyEyebrow}
        title={content.homeCopy.whyTitle}
        subtitle={content.homeCopy.whySubtitle}
      >
        <WhyChoose3DMatrix points={content.whyChoosePoints} />
      </Section>

      {/* 4b. Sector Execution Case Highlights & Partner Brand Logos */}
      <ClientTrustShowcase compact showPartners />

      {/* 5. Sleek 3D Gold-Framed Executive CTA Banner Linking to Subpages */}
      <div className="eg-gold-bar" aria-hidden="true" />
      <Section
        className="[content-visibility:auto] [contain-intrinsic-size:auto_320px]"
        backdrop={<SectionBackgroundFX variant="contact" tone="light" />}
      >
        <RevealBlock>
          <Tilt3DCard maxTilt={3.5}>
            <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border-2 border-[#D4AF37]/60 bg-[linear-gradient(135deg,#0B1628_0%,#182B49_60%,#111E33_100%)] p-6 text-white shadow-[0_24px_60px_rgba(17,30,51,0.28)] sm:p-10">
              <CorporateSectionBackdrop
                imageSrc={gfsBgLobbyNavyImg}
                tone="navy"
                dataPageBg="home-cta"
              />
              <ElectricalBackdrop variant="page" className="pointer-events-none opacity-15" />
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center rounded-full border border-[#D4AF37]/50 bg-[#111E33] px-3 py-1 text-[11px] font-bold tracking-wider text-[#F5E08E] uppercase">
                    {content.homeCopy.ctaEyebrow}
                  </span>
                  <h2 className="text-h2 mt-3 text-white">
                    {content.homeCopy.ctaTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15.5px]">
                    {content.homeCopy.ctaSubtitle}
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                  <Link
                    to={ROUTES.CONTACT}
                    className="eg-btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 text-sm font-bold"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={ROUTES.AMC_SERVICES}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <MapPin className="h-4 w-4 text-[#F5E08E]" aria-hidden="true" />
                    <span>Explore AMC Services</span>
                  </Link>
                  <Link
                    to={ROUTES.BLOG}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/25 bg-white/5 px-5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#F5E08E] hover:text-[#F5E08E]"
                  >
                    <span>Facility Care Insights</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </RevealBlock>
      </Section>

      {/* Quick Quote & Site Visit Request Modal */}
      <Modal
        isOpen={activeModal !== null}
        onClose={closeModal}
        title={
          activeModal === 'visit'
            ? 'Request a Free Site Visit'
            : `Get a Quote: ${selectedService.title}`
        }
        description={
          activeModal === 'visit'
            ? 'Tell us about your property and what work or materials you need. Our team will arrange a visit.'
            : `${selectedService.shortDesc}`
        }
      >
        {submittedType && modalDelivery ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h4 className="text-h4 text-[var(--text-heading)]">
              {modalDelivery.status === 'delivered'
                ? submittedType === 'visit'
                  ? 'Site Visit Request Submitted'
                  : 'Quote Request Submitted'
                : 'Send Request Directly'}
            </h4>
            <p className="text-small mt-2 text-[var(--text-muted)]">
              {modalDelivery.status === 'delivered'
                ? 'Your inquiry has been submitted to our server. You can also notify us on WhatsApp below.'
                : 'Server submission is not configured in preview mode — click WhatsApp or Email below to send your details now:'}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <a
                href={modalDelivery.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-4 text-xs font-semibold text-white hover:bg-[#15803D]"
              >
                Send via WhatsApp
              </a>
              <a
                href={modalDelivery.mailtoUrl}
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-heading)] hover:border-[#D4AF37]"
              >
                Open in Email
              </a>
            </div>
            <div className="mt-5">
              <Button onClick={closeModal}>Close</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeModal === 'quote' && (
              <div className="rounded-[var(--radius-md)] border border-[#D4AF37]/35 bg-[#FDF9EC] p-3.5 dark:bg-white/5">
                <p className="text-caption font-semibold text-[#8A6305] uppercase dark:text-[#F5E08E]">
                  What is included in {selectedService.title}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-caption flex items-start gap-2 text-[var(--text-body)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8860B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Input
              label="Your Name"
              name="fullName"
              required
              placeholder="Enter your full name"
            />
            <Input
              label="Company / Property Name"
              name="companyName"
              placeholder="Hotel, factory, office, or building name"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                required
                placeholder="Your contact number"
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                required
                placeholder="name@company.com"
              />
            </div>
            <Textarea
              label={
                activeModal === 'visit'
                  ? 'Work or Materials Needed'
                  : 'Project Details'
              }
              name="details"
              rows={3}
              required
              placeholder="Briefly describe the repair, installation, cleaning, or materials you need."
            />

            {modalError && (
              <p
                role="alert"
                className="rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
              >
                {modalError}
              </p>
            )}

            <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
              Privacy note: Details submitted here are used strictly to prepare your quote or schedule your site visit.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={closeModal}>
                Cancel
              </Button>
              <Button type="submit" disabled={isModalSubmitting}>
                {isModalSubmitting
                  ? 'Sending...'
                  : activeModal === 'visit'
                    ? 'Request a Free Site Visit'
                    : 'Get a Quote'}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
