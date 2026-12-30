import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import {
  Accordion,
  Button,
  Container,
  Input,
  Modal,
  Section,
  Textarea,
} from '@/components/ui';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { SERVICE_ICON_MAP } from '@/constants/serviceIcons';
import { SERVICE_PHOTO_MAP } from '@/constants/serviceMedia';
import { getServiceTheme } from '@/constants/serviceThemes';
import { siteConfig } from '@/constants/siteConfig';
import { SERVICE_DETAIL_SUPPLEMENT } from '@/features/services/serviceDetailsExtra';
import { ServiceDeliverables3D } from '@/features/services/ServiceDeliverables3D';
import { ServiceHeroBackdropImage } from '@/features/services/ServiceHeroBackdropImage';
import { ServicePhotoShowcaseRows } from '@/features/services/ServicePhotoShowcaseRows';
import {
  ServiceRunningPhotoStage,
  type TouchAnimMode,
} from '@/features/services/ServiceRunningPhotoCard';
import { cn } from '@/utils/cn';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  usePageSeo,
} from '@/hooks/usePageSeo';
import NotFoundPage from '@/pages/NotFoundPage';
import { getServiceRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';

export default function ServiceDetailPage() {
  const { serviceId = '' } = useParams<{ serviceId: string }>();
  const { content } = useSiteContent();
  const service = content.services.find((item) => item.id === serviceId);
  const supplement = service ? SERVICE_DETAIL_SUPPLEMENT[service.id] : undefined;

  usePageSeo({
    title: supplement?.seoTitle ?? (service ? `${service.title} | Eagle GFS Services` : 'Service Not Found'),
    description:
      supplement?.seoDescription ??
      service?.shortDesc ??
      'Integrated facility maintenance service by Eagle GFS — Global Facility Solution Pvt. Ltd.',
    canonicalPath: service ? getServiceRoute(service.id) : ROUTES.SERVICES,
    noIndex: !service,
    jsonLd: service
      ? [
          buildServiceJsonLd({
            name: service.title,
            serviceType: service.categoryLabel,
            description: supplement?.seoDescription ?? service.shortDesc,
            path: getServiceRoute(service.id),
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: ROUTES.HOME },
            { name: 'Services', path: ROUTES.SERVICES },
            { name: service.title, path: getServiceRoute(service.id) },
          ]),
          ...(supplement?.faqs?.length
            ? [
                buildFaqJsonLd(
                  supplement.faqs.map((faq) => ({
                    question: faq.title,
                    answer: faq.content,
                  })),
                ),
              ]
            : []),
        ]
      : undefined,
  });

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<InquiryDeliveryResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [touchMode, setTouchMode] = useState<TouchAnimMode>('flip');

  if (!service) {
    return <NotFoundPage />;
  }

  const ServiceIcon = SERVICE_ICON_MAP[service.id] ?? Wrench;
  const servicePhoto =
    content.photos.services[service.id] ?? SERVICE_PHOTO_MAP[service.id];
  const tradeTheme = getServiceTheme(service.id);
  const resolvedSupplement = supplement ?? {
    seoTitle: `${service.title} | Eagle GFS Services`,
    seoDescription: service.shortDesc,
    h1Heading: service.title,
    imageAlt: `${service.title} by ${siteConfig.legalName}`,
    overview: `${service.shortDesc} Executed by ${content.brand.legalName} with background-verified technical staff and genuine commercial materials.`,
    benefits: service.deliverables,
    idealProperties: [
      'Corporate Offices & IT Parks',
      'Hotels & Hospitality Venues',
      'Manufacturing Plants & Factories',
      'Hospitals & Commercial Buildings',
    ],
    processHighlights: [
      'Site inspection and itemized work scope confirmation',
      'Safe execution aligned around active business shifts',
      'Joint completion check and ongoing support option',
    ],
    faqs: [],
    relatedIds: [],
  };

  const whatsappDirectUrl = `https://wa.me/${content.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${siteConfig.name}, I would like details and a quotation for ${service.title}.`,
  )}`;

  const handleOpenQuote = () => {
    setDeliveryResult(null);
    setFormError(null);
    setIsQuoteOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get('detailQuoteName') ?? '').trim();
    const company = String(data.get('detailQuoteCompany') ?? '').trim();
    const email = String(data.get('detailQuoteEmail') ?? '').trim();
    const phone = String(data.get('detailQuotePhone') ?? '').trim();
    const details = String(data.get('detailQuoteDetails') ?? '').trim();

    if (name.length < 2 || !details) {
      setFormError('Please enter your name and work details.');
      return;
    }
    if (!isValidEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(phone)) {
      setFormError('Please enter a valid 10–15 digit phone number.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    const result = await dispatchInquiry(
      {
        source: `ServiceDetailPage:${service.id}`,
        intent: 'quote',
        name,
        company,
        phone,
        email,
        category: service.title,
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
      {/* Dedicated Service Banner With Blended Service Photo Theme */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/60 py-8 text-[#182B49] md:py-12 dark:bg-[#0D1627]/65 dark:text-white">
        <ServiceHeroBackdropImage
          serviceId={service.id}
          primaryPhoto={servicePhoto}
          theme={tradeTheme}
        />
        <ElectricalBackdrop variant="hero" className="opacity-45 dark:opacity-30" />
        <SectionBackgroundFX variant="services" tone="light" className="opacity-70" />

        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Services', to: ROUTES.SERVICES },
              { label: service.title },
            ]}
            className="mb-6"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[12.5px] font-bold',
                    tradeTheme.heroPillClass,
                  )}
                >
                  <ServiceIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{service.categoryLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#182B49]/15 bg-white/90 px-3.5 py-1 text-[12.5px] font-semibold text-[#182B49] dark:border-[#D4AF37]/35 dark:bg-[#182B49] dark:text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                  <span>{service.sla}</span>
                </span>
              </div>

              <h1 className="text-display text-[#182B49] dark:text-white">
                {resolvedSupplement.h1Heading}
              </h1>

              <p className="text-body-lg mt-4 text-slate-600 dark:text-slate-300">
                {service.shortDesc}
              </p>
              <p className="text-body mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
                {resolvedSupplement.overview}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleOpenQuote}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request a Quote
                </Button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#15803D] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={`tel:${content.phoneHref}`}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
                >
                  <Phone className="h-4 w-4 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                  <span>{content.phone}</span>
                </a>
              </div>
            </motion.div>

            {/* Right Framed Running Service Photograph Card */}
            {servicePhoto && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <Tilt3DCard maxTilt={6}>
                  <div
                    className={cn(
                      'group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border-2 transition-all duration-300',
                      tradeTheme.heroFrameClass,
                      touchMode === 'orbit' &&
                        'ring-2 ring-[#D4AF37]/55 ring-offset-2 ring-offset-transparent',
                      touchMode === 'zoom' &&
                        'shadow-[0_28px_64px_rgba(11,22,40,0.42)]',
                    )}
                  >
                    <ServiceRunningPhotoStage
                      serviceId={service.id}
                      serviceTitle={service.title}
                      primaryOverride={servicePhoto}
                      fallbackAlt={resolvedSupplement.imageAlt}
                      priority
                      touchMode={touchMode}
                      onTouchModeChange={setTouchMode}
                      intervalMs={1200}
                    />
                  </div>
                </Tilt3DCard>
              </motion.div>
            )}
          </div>
        </Container>
      </section>

      {/* Detailed Service Scope & Deliverables */}
      <Section
        eyebrow="Scope of Work"
        title={`What Is Included in ${service.title}`}
        subtitle={`Delivered by ${content.brand.legalName} for commercial, hospitality, and industrial clients.`}
      >
        <ServiceDeliverables3D
          serviceId={service.id}
          deliverables={service.deliverables}
          theme={tradeTheme}
          ServiceIcon={ServiceIcon}
        />

        <ServicePhotoShowcaseRows
          serviceId={service.id}
          onRequestQuote={handleOpenQuote}
        />
      </Section>

      {/* Service-Specific FAQs */}
      {resolvedSupplement.faqs.length > 0 && (
        <Section
          surface="muted"
          eyebrow="Common Questions"
          title={`${service.title} — Frequently Asked Questions`}
        >
          <div className="max-w-3xl">
            <Accordion items={resolvedSupplement.faqs} />
          </div>
        </Section>
      )}

      {/* Navigation & Quote CTA Back to Directory */}
      <Section surface={resolvedSupplement.faqs.length > 0 ? 'default' : 'muted'}>
        <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#182B49] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-h3 text-white">
              Need {service.title} at Your Property?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Book a free site inspection or request an itemized quote from our Bengaluru desk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={handleOpenQuote} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Get a Quote
            </Button>
            <Link
              to={ROUTES.AMC_SERVICES}
              className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 text-xs font-semibold text-[#F5E08E] transition-colors hover:bg-[#D4AF37]/25"
            >
              <span>Explore AMC Services</span>
            </Link>
            <Link
              to={ROUTES.SERVICES}
              className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>
          </div>
        </div>
      </Section>

      {/* Quote Request Modal */}
      <Modal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        title={`Request Quote: ${service.title}`}
        description={service.shortDesc}
      >
        {deliveryResult ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-h4 text-[var(--text-heading)]">
              {deliveryResult.status === 'delivered'
                ? 'Quote Request Submitted'
                : 'Send Your Service Request'}
            </h3>
            <p className="text-small mt-2 text-[var(--text-muted)]">
              {deliveryResult.status === 'delivered'
                ? `Your inquiry for ${service.title} has been submitted.`
                : `Server submission is offline in preview mode. Use WhatsApp or Email below to send your ${service.title} request directly:`}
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
              <Button onClick={() => setIsQuoteOpen(false)}>Done</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Your Name"
              name="detailQuoteName"
              placeholder="Enter your name"
              required
            />
            <Input
              label="Company / Property Name"
              name="detailQuoteCompany"
              placeholder="Office, hotel, plant, or building name"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Email Address"
                name="detailQuoteEmail"
                type="email"
                placeholder="name@company.com"
                leftIcon={<Mail className="h-4 w-4" />}
                required
              />
              <Input
                label="Phone Number"
                name="detailQuotePhone"
                type="tel"
                placeholder="Your phone number"
                leftIcon={<Phone className="h-4 w-4" />}
                required
              />
            </div>
            <Textarea
              label="Work Requirements"
              name="detailQuoteDetails"
              placeholder={`Describe your ${service.title.toLowerCase()} requirements or preferred visit timing...`}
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
            <div className="flex justify-end gap-2.5 pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsQuoteOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
