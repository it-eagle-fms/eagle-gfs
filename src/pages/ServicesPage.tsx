import { type FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  gfsBgLobbyNavyImg,
  gfsBgStudioWorkstationsImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { CategoryBrandShowcase } from '@/components/common/BrandLogoCard';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { HeroVisual3DPanel } from '@/components/common/HeroVisual3DPanel';
import {
  Button,
  Container,
  Input,
  Modal,
  RevealBlock,
  Section,
  Textarea,
} from '@/components/ui';
import { SERVICE_BRAND_MAP } from '@/constants/materialBrands';
import { type FacilityService } from '@/constants/servicesData';
import { SERVICE_PHOTO_MAP } from '@/constants/serviceMedia';
import { siteConfig } from '@/constants/siteConfig';
import { buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import { useSiteContent } from '@/store/siteContentContext';
import { ServicesCatalogue3D } from '@/features/services/ServicesCatalogue3D';
import { ServiceRunningPhotoStage } from '@/features/services/ServiceRunningPhotoCard';
import { getServiceRoute, ROUTES } from '@/routes/paths';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';

export default function ServicesPage() {
  usePageSeo({
    title: 'Office Maintenance Services in Bangalore | Eagle GFS',
    description:
      'Explore commercial office and factory maintenance services across Bangalore—from Wilson Garden to Whitefield, Peenya, and Electronic City by Eagle GFS.',
    canonicalPath: ROUTES.SERVICES,
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: ROUTES.HOME },
      { name: 'Our Services', path: ROUTES.SERVICES },
    ]),
  });
  const { hash } = useLocation();
  const { content } = useSiteContent();
  const FACILITY_SERVICES = content.services;
  const [activeServiceTileId, setActiveServiceTileId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<FacilityService | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<InquiryDeliveryResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const targetId = hash.replace(/^#/, '');
    if (!targetId) return undefined;
    if (FACILITY_SERVICES.some((s) => s.id === targetId)) {
      setActiveServiceTileId(targetId);
      const timer = window.setTimeout(() => {
        detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [hash, FACILITY_SERVICES]);

  const highlightedService = activeServiceTileId
    ? FACILITY_SERVICES.find((s) => s.id === activeServiceTileId) ?? null
    : null;

  const handleOpenQuote = (service: FacilityService) => {
    setSelectedService(service);
    setDeliveryResult(null);
    setFormError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get('serviceQuoteName') ?? '').trim();
    const email = String(data.get('serviceQuoteEmail') ?? '').trim();
    const phone = String(data.get('serviceQuotePhone') ?? '').trim();
    const details = String(data.get('serviceQuoteDetails') ?? '').trim();
    if (name.length < 2 || !details) {
      setFormError('Please enter your name and work details.');
      return;
    }
    if (!isValidEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(phone)) {
      setFormError('Please enter a valid 10–15 digit Indian or international phone number.');
      return;
    }
    setFormError(null);
    setIsSubmitting(true);
    const result = await dispatchInquiry(
      {
        source: 'ServicesPage',
        intent: 'quote',
        name,
        phone,
        email,
        category: selectedService?.title ?? 'Facility Maintenance Service',
        details,
      },
      content.phoneHref,
      content.email,
    );
    setIsSubmitting(false);
    if (result.status === 'error') {
      setFormError(result.errorMessage ?? 'Unable to submit right now. Please try again.');
      return;
    }
    setDeliveryResult(result);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-9 text-[#182B49] md:py-12 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={gfsBgLobbyNavyImg}
          tone="hero"
          priority
          dataPageBg="services-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="services" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'Services' }]} className="mb-5" />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 text-[13px] font-semibold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  Our Services
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#182B49]/15 bg-white/80 px-3.5 py-1 text-[13px] font-semibold text-[#334155] dark:border-[#D4AF37]/35 dark:bg-[#182B49] dark:text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                  {FACILITY_SERVICES.length} Maintenance Services
                </span>
              </div>

              <h1 className="text-display text-[#182B49] dark:text-white">
                {content.pagesCopy.servicesTitle}{' '}
                <span className="eg-gold-text-light dark:eg-gold-text">
                  {content.pagesCopy.servicesHighlightedTitle}
                </span>{' '}
                {content.pagesCopy.servicesTitleSuffix}
              </h1>

              <p className="text-body-lg mt-4 text-slate-600 dark:text-slate-300">
                {content.pagesCopy.servicesSubtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => handleOpenQuote(FACILITY_SERVICES[0])}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
                <Link
                  to={ROUTES.PRODUCTS}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
                >
                  View Materials
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#182B49]/20 px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:text-[#8A6811] sm:w-auto dark:border-[#D4AF37]/40 dark:text-white dark:hover:text-[#F5E08E]"
                >
                  Request a Free Site Visit
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroVisual3DPanel variant="services" />
            </div>
          </div>
        </Container>
      </section>

      {/* Full Service Directory — Luxury Ivory Architectural Rectangular Catalogue */}
      <div className="h-[1px] w-full bg-[#C89D3C]/40" aria-hidden="true" />
      <Section
        className="bg-[radial-gradient(circle_at_12%_8%,rgba(200,157,60,0.06),transparent_46%),radial-gradient(circle_at_88%_90%,rgba(140,103,35,0.05),transparent_48%),linear-gradient(180deg,#FAF8F3_0%,#F6F3EB_100%)] dark:bg-[#0D1627] dark:[background-image:none]"
        eyebrow="Service Catalogue"
        title="All 12 Facility Maintenance Services"
      >

        {/* Full Eagle GFS Scope & Deliverables Panel for Selected Service */}
        {highlightedService && (
          <motion.div
            ref={detailPanelRef}
            key={highlightedService.id}
            initial={{ opacity: 0.7, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 scroll-mt-28 rounded-[var(--radius-xl)] border-2 border-[#D4AF37]/70 bg-[#FFFDF7] p-5 shadow-lg sm:p-7 dark:bg-[#182B49]"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {(content.photos?.services?.[highlightedService.id] ??
                SERVICE_PHOTO_MAP[highlightedService.id]) && (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-[#D4AF37]/45 bg-[#182B49] lg:col-span-4 lg:aspect-auto lg:min-h-[240px]">
                  <ServiceRunningPhotoStage
                    serviceId={highlightedService.id}
                    serviceTitle={highlightedService.title}
                    primaryOverride={
                      content.photos?.services?.[highlightedService.id] ??
                      SERVICE_PHOTO_MAP[highlightedService.id]
                    }
                    fallbackAlt={`${highlightedService.title} — Eagle GFS Indian specialist`}
                    showCaption
                    intervalMs={1600}
                  />
                </div>
              )}

              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#182B49] px-3 py-1 text-[11px] font-bold tracking-wider text-[#F5E08E] uppercase dark:bg-[#111E33]">
                        {highlightedService.categoryLabel}
                      </span>
                      <span className="rounded-full border border-[#D4AF37]/45 bg-white px-3 py-1 text-[11px] font-bold text-[#8A6811] dark:bg-[#111E33] dark:text-[#F5E08E]">
                        {highlightedService.sla}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveServiceTileId(null)}
                      className="cursor-pointer rounded-[var(--radius-md)] border border-[var(--border-default)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-heading)] dark:bg-[#111E33]"
                    >
                      Close Details
                    </button>
                  </div>

                  <h3 className="text-h2 mt-3 text-[#182B49] dark:text-white">
                    {highlightedService.title} &mdash; Eagle GFS Scope
                  </h3>
                  <p className="text-body mt-2 text-[#334155] dark:text-slate-200">
                    {highlightedService.shortDesc}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-300">
                    Executed by <strong>{content.brand.legalName}</strong> with background-verified technicians, workplace PPE safety protocols, and genuine spares for Hotels, Corporate Offices, Factories, Hospitals, and Commercial Complexes across {siteConfig.serviceArea}.
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#D4AF37]/25 pt-4 md:grid-cols-3">
                    {highlightedService.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/30 bg-white p-3 text-xs leading-relaxed text-[#334155] dark:bg-[#111E33] dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/25 pt-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
                    <Building2 className="h-4 w-4 text-[#B8860B] dark:text-[#F5E08E]" aria-hidden="true" />
                    <span>On-Call Repair &bull; Scheduled Monthly AMC &bull; Dedicated Staff</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      to={getServiceRoute(highlightedService.id)}
                      className="eg-btn-gold inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] px-3.5 text-xs font-bold"
                    >
                      <span>Open Full Page</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Button size="sm" onClick={() => handleOpenQuote(highlightedService)}>
                      Get a Quote
                    </Button>
                    <a
                      href={`tel:${content.phoneHref}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] border border-[#D4AF37]/60 bg-white px-3.5 text-xs font-bold text-[#182B49] hover:border-[#B8860B] dark:bg-[#111E33] dark:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#B8860B] dark:text-[#F5E08E]" aria-hidden="true" />
                      <span>Call {content.phone}</span>
                    </a>
                    <a
                      href={`https://wa.me/${content.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello Eagle GFS, I need details and a quote for ${highlightedService.title}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] bg-[#16A34A] px-3.5 text-xs font-bold text-white hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                {SERVICE_BRAND_MAP[highlightedService.id] && (
                  <div className="mt-5">
                    <CategoryBrandShowcase
                      compact
                      title={`Materials & Partner Brands for ${highlightedService.title}`}
                      brandIds={SERVICE_BRAND_MAP[highlightedService.id].brandIds}
                      relatedMaterialIds={SERVICE_BRAND_MAP[highlightedService.id].relatedMaterialIds}
                      actionTo={ROUTES.PRODUCTS}
                      actionLabel="Browse Materials"
                    />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0.72, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ServicesCatalogue3D
            services={FACILITY_SERVICES}
            allServices={FACILITY_SERVICES}
            inspectedServiceId={activeServiceTileId}
            onInspect={(service) => {
              setActiveServiceTileId((prev) =>
                prev === service.id ? null : service.id,
              );
              window.setTimeout(() => {
                detailPanelRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }, 80);
            }}
          />
        </motion.div>
      </Section>

      {/* CTA Banner */}
      <Section
        surface="muted"
        backdrop={
          <CorporateSectionBackdrop
            imageSrc={gfsBgStudioWorkstationsImg}
            tone="muted"
            dataPageBg="services-cta"
          />
        }
      >
        <RevealBlock className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-h2 text-[var(--text-heading)]">
              Looking for Planned Maintenance or Combined Trade Support?
            </h2>
            <p className="text-body-lg mt-2 text-[var(--text-muted)]">
              Arrange a complimentary site visit with our Bengaluru coordination desk to
              review repairs, AMCs, and matching materials under one account.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              to={ROUTES.CONTACT}
              className="eg-btn-gold inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 text-[15px] sm:w-auto"
            >
              Contact Our Team
            </Link>
            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#182B49]/20 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:border-[#D4AF37]/40 dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
            >
              View Materials
            </Link>
          </div>
        </RevealBlock>
      </Section>

      {/* Quote Modal */}
      <Modal
        isOpen={selectedService !== null}
        onClose={() => setSelectedService(null)}
        title={
          selectedService
            ? `Get a Quote: ${selectedService.title}`
            : 'Request a Service Quote'
        }
        description={
          selectedService
            ? selectedService.shortDesc
            : 'Tell us what service your property needs.'
        }
      >
        {deliveryResult ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-h4 text-[var(--text-heading)]">
              {deliveryResult.status === 'delivered'
                ? 'Quote Request Submitted'
                : 'Send Your Service Quote Request'}
            </h3>
            <p className="text-small mt-2 text-[var(--text-muted)]">
              {deliveryResult.status === 'delivered'
                ? `Your inquiry for ${selectedService?.title} has been submitted to our server.`
                : `Server submission is offline in preview mode. Use WhatsApp or Email below to send your ${selectedService?.title} inquiry directly:`}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <a
                href={deliveryResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-4 text-xs font-semibold text-white hover:bg-[#15803D]"
              >
                Send via WhatsApp
              </a>
              <a
                href={deliveryResult.mailtoUrl}
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-heading)] hover:border-[#D4AF37]"
              >
                Open in Email
              </a>
            </div>
            <div className="mt-5">
              <Button onClick={() => setSelectedService(null)}>Done</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {selectedService && selectedService.deliverables.length > 0 && (
              <div className="rounded-[var(--radius-md)] border border-[#D4AF37]/35 bg-[#FDF9EC] p-3.5 dark:bg-white/5">
                <p className="text-caption font-semibold text-[#8A6305] uppercase dark:text-[#F5E08E]">
                  What Eagle GFS Includes in {selectedService.title} ({selectedService.sla})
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
              name="serviceQuoteName"
              placeholder="Enter your name"
              required
            />
            <Input
              label="Email Address"
              name="serviceQuoteEmail"
              type="email"
              placeholder="name@company.com"
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />
            <Input
              label="Phone Number"
              name="serviceQuotePhone"
              type="tel"
              placeholder="Your phone number"
              leftIcon={<Phone className="h-4 w-4" />}
              required
            />
            <Textarea
              label="Work Details"
              name="serviceQuoteDetails"
              placeholder="Describe the repair, installation, or maintenance work needed..."
              rows={3}
              required
            />
            {formError && (
              <p
                role="alert"
                className="rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
              >
                {formError}
              </p>
            )}
            <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
              Privacy note: Details submitted here are used solely to respond to your service inquiry.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                to={ROUTES.CONTACT}
                onClick={() => setSelectedService(null)}
                className="text-xs font-semibold text-[var(--text-primary-link)] hover:underline"
              >
                Or open full Contact Us form →
              </Link>
              <div className="flex gap-2.5">
                <Button type="button" variant="ghost" onClick={() => setSelectedService(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Get a Quote'}
                </Button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
