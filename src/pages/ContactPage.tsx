import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  gfsBgBoardroomWalnutImg,
  gfsBgGlassOperationsImg,
  gfsBgReceptionOakImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { HeroVisual3DPanel } from '@/components/common/HeroVisual3DPanel';
import { CustomerFeedbackSection } from '@/features/contact/CustomerFeedbackSection';
import {
  Accordion,
  Button,
  Card,
  Container,
  Input,
  RevealBlock,
  Section,
  Select,
  StaggerGrid,
  StaggerItem,
  Textarea,
} from '@/components/ui';
import { siteConfig } from '@/constants/siteConfig';
import { TARGET_CUSTOMERS } from '@/features/home/homeData';
import { buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import { ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';

export default function ContactPage() {
  usePageSeo({
    title: 'Contact Eagle GFS | Site Visit, AMC & Material Supply Enquiries',
    description:
      'Connect with Eagle GFS — Global Facility Solution Pvt. Ltd. in Wilson Garden, Bengaluru (+91 95389 98799) for facility maintenance quotes, AMC plans, or bulk material orders.',
    canonicalPath: ROUTES.CONTACT,
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: ROUTES.HOME },
      { name: 'Contact Us', path: ROUTES.CONTACT },
    ]),
  });
  const { content } = useSiteContent();
  const FACILITY_SERVICES = content.services;
  const PRODUCT_SUPPLY_CATEGORIES = content.products;
  const [submittedIntent, setSubmittedIntent] = useState<'quote' | 'visit' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<InquiryDeliveryResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('contactName') ?? '').trim();
    const company = String(formData.get('contactCompany') ?? '').trim();
    const phone = String(formData.get('contactPhone') ?? '').trim();
    const email = String(formData.get('contactEmail') ?? '').trim();
    const need = String(formData.get('contactNeed') ?? '').trim();
    const property = String(formData.get('contactProperty') ?? '').trim();
    const details = String(formData.get('contactDetails') ?? '').trim();

    if (name.length < 2 || company.length < 2 || !details) {
      setFormError('Please fill in your name, company/property name, and request details.');
      return;
    }
    if (!isValidPhone(phone)) {
      setFormError('Please enter a valid 10–15 digit Indian or international phone number.');
      return;
    }
    if (!isValidEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const intent =
      submitter instanceof HTMLButtonElement && submitter.value === 'visit'
        ? 'visit'
        : 'quote';

    setFormError(null);
    setIsSubmitting(true);
    const result = await dispatchInquiry(
      {
        source: 'ContactPage',
        intent,
        name,
        company,
        phone,
        email,
        category: `${need}${property ? ` (${property})` : ''}`,
        details,
      },
      content.phoneHref,
      content.email,
    );
    setIsSubmitting(false);

    if (result.status === 'error') {
      setFormError(result.errorMessage ?? 'Submission failed. Please try WhatsApp or Email.');
      return;
    }

    setDeliveryResult(result);
    setSubmittedIntent(intent);
  };

  const requestOptions = [
    { label: 'Request a Free Site Visit', value: 'Free Site Visit' },
    ...FACILITY_SERVICES.map((service) => ({
      label: `Service: ${service.title}`,
      value: service.title,
    })),
    ...PRODUCT_SUPPLY_CATEGORIES.map((category) => ({
      label: `Materials: ${category.title}`,
      value: category.title,
    })),
  ];

  const propertyOptions = TARGET_CUSTOMERS.map((item) => ({
    label: item,
    value: item,
  }));

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-8 text-[#182B49] md:py-11 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={gfsBgReceptionOakImg}
          tone="hero"
          priority
          dataPageBg="contact-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="contact" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} className="mb-5" />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 text-[13px] font-semibold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Contact Us
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#182B49]/15 bg-white/80 px-3.5 py-1 text-[13px] font-semibold text-[#334155] dark:border-[#D4AF37]/35 dark:bg-[#182B49] dark:text-slate-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                  Services &amp; Materials Support
                </span>
              </div>

              <h1 className="text-display text-[#182B49] dark:text-white">
                {content.pagesCopy.contactTitle}{' '}
                <span className="eg-gold-text-light dark:eg-gold-text">
                  {content.pagesCopy.contactHighlightedTitle}
                </span>{' '}
                {content.pagesCopy.contactTitleSuffix}
              </h1>

              <p className="text-body-lg mt-4 text-slate-600 dark:text-slate-300">
                {content.pagesCopy.contactSubtitle}
              </p>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroVisual3DPanel variant="contact" />
            </div>
          </div>
        </Container>
      </section>

      {/* Main Contact Form & Details */}
      <Section
        backdrop={
          <>
            <CorporateSectionBackdrop
              imageSrc={gfsBgGlassOperationsImg}
              tone="muted"
              dataPageBg="contact-enquiries"
            />
            <SectionBackgroundFX variant="contact" tone="light" />
          </>
        }
        eyebrow="Business Enquiries"
        title="Schedule a Site Visit or Request a Clear Quotation"
        subtitle="Share your property details below or reach our coordination desk directly Monday through Saturday, 9:30 AM to 6:30 PM."
      >
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Request Form */}
          <RevealBlock className="lg:col-span-7">
            <Card padding="lg" className="h-full">
              {submittedIntent && deliveryResult ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="text-h3 text-[var(--text-heading)]">
                    {deliveryResult.status === 'delivered'
                      ? submittedIntent === 'visit'
                        ? 'Site Visit Request Submitted'
                        : `Quote Request Submitted — ${siteConfig.name}`
                      : 'Send Your Inquiry Directly'}
                  </h2>
                  <p className="text-body mx-auto mt-2 max-w-md text-[var(--text-muted)]">
                    {deliveryResult.status === 'delivered'
                      ? `Your ${submittedIntent === 'visit' ? 'site visit booking' : 'quote inquiry'} has been transmitted to our server. You can also message us on WhatsApp below.`
                      : 'Direct server submission is not connected on this preview. Your details are formatted cleanly below — tap WhatsApp or Email App to send directly.'}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={deliveryResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <a
                      href={deliveryResult.mailtoUrl}
                      className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] px-4 text-sm font-semibold text-[var(--text-heading)] hover:border-[#D4AF37]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                  <div className="mt-6">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmittedIntent(null);
                        setDeliveryResult(null);
                      }}
                    >
                      Edit or Send Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <StaggerGrid staggerDelay={0.06} className="space-y-5">
                    <StaggerItem>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Your Name"
                          name="contactName"
                          placeholder="Enter your name"
                          required
                        />
                        <Input
                          label="Company / Property Name"
                          name="contactCompany"
                          placeholder="Hotel, factory, or office name"
                          required
                        />
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                          label="Phone Number"
                          name="contactPhone"
                          type="tel"
                          placeholder="Your phone number"
                          leftIcon={<Phone className="h-4 w-4" />}
                          required
                        />
                        <Input
                          label="Email Address"
                          name="contactEmail"
                          type="email"
                          placeholder="name@company.com"
                          leftIcon={<Mail className="h-4 w-4" />}
                          required
                        />
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Select
                          label="What Do You Need?"
                          name="contactNeed"
                          options={requestOptions}
                        />
                        <Select
                          label="Property Type"
                          name="contactProperty"
                          options={propertyOptions}
                        />
                      </div>
                    </StaggerItem>

                    <StaggerItem>
                      <Textarea
                        label="Work or Materials Details"
                        name="contactDetails"
                        placeholder="Share what maintenance work or materials you need, location, and preferred timing..."
                        rows={4}
                        required
                      />
                    </StaggerItem>

                    {formError && (
                      <p
                        role="alert"
                        className="rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
                      >
                        {formError}
                      </p>
                    )}

                    <StaggerItem>
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                        <Button
                          type="submit"
                          value="quote"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto"
                          rightIcon={<Send className="h-4 w-4" />}
                        >
                          {isSubmitting ? 'Submitting...' : 'Get a Quote'}
                        </Button>
                        <Button
                          type="submit"
                          value="visit"
                          size="lg"
                          variant="outline"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto"
                        >
                          Request a Free Site Visit
                        </Button>
                        <a
                          href={`https://wa.me/${content.phoneHref.replace(/\D/g, '') || '919538998799'}?text=${encodeURIComponent(
                            `Hello ${siteConfig.groupName}, I would like to schedule a site visit or request a quote.`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#15803D] sm:w-auto"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>WhatsApp Now</span>
                        </a>
                      </div>
                      <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                        Privacy note: Your name, phone number, and email are used solely by {siteConfig.name} to respond to your booking or quote request.
                      </p>
                    </StaggerItem>
                  </StaggerGrid>
                </form>
              )}
            </Card>
          </RevealBlock>

          {/* Direct Contact Details */}
          <RevealBlock className="lg:col-span-5" delay={0.1}>
            <Card padding="md" className="flex h-full flex-col justify-between">
              <h2 className="text-h4 text-[var(--text-heading)]">Bengaluru Coordination Desk</h2>
              <p className="text-small mt-1 text-[var(--text-muted)]">
                Speak directly with our team for facility service bookings, AMC proposals, or wholesale supply orders.
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href={`tel:${content.phoneHref}`}
                  className="group flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-default)] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-md"
                >
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary-600)] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-caption font-semibold text-[var(--text-muted)] uppercase">
                      Phone
                    </p>
                    <p className="text-body font-semibold text-[var(--text-heading)]">
                      {content.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${content.email}`}
                  className="group flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-default)] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-md"
                >
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary-600)] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-caption font-semibold text-[var(--text-muted)] uppercase">
                      Email
                    </p>
                    <p className="text-body break-all font-semibold text-[var(--text-heading)] sm:break-normal">
                      {content.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-default)] p-3.5 transition-colors hover:border-[#D4AF37]/60">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary-600)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-caption font-semibold text-[var(--text-muted)] uppercase">
                      Working Hours
                    </p>
                    <p className="text-small font-medium text-[var(--text-heading)]">
                      {content.hours}
                    </p>
                  </div>
                </div>

                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-default)] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:shadow-md"
                >
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary-600)] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-caption font-semibold text-[var(--text-muted)] uppercase">
                      Corporate Office (Bengaluru HQ)
                    </p>
                    <p className="text-small mt-0.5 font-medium text-[var(--text-heading)]">
                      {content.address}
                    </p>
                    <span className="mt-1.5 inline-block text-xs font-semibold text-[var(--text-primary-link)] group-hover:underline">
                      Open Location in Google Maps →
                    </span>
                  </div>
                </a>
              </div>
            </Card>
          </RevealBlock>
        </div>

        {/* Full-Width Aligned Interactive Wilson Garden, Bengaluru HQ Location Map */}
        <RevealBlock className="mt-8" delay={0.14}>
          <Card padding="none" className="overflow-hidden border-[#D4AF37]/45 shadow-[var(--eg-shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[#182B49] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-[#F5E08E]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">
                    Wilson Garden, Bengaluru HQ
                  </p>
                  <p className="text-xs text-slate-300">
                    {content.address}
                  </p>
                </div>
              </div>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="eg-btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#182B49]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
            <div className="h-[340px] w-full bg-slate-100 sm:h-[400px] lg:h-[430px] dark:bg-[#0D1627]">
              <iframe
                title="Eagle GFS Wilson Garden Bengaluru Office Location Map"
                src="https://maps.google.com/maps?q=Batavia%20Heritage%2010th%20Cross%20Road%20Wilson%20Garden%20Bengaluru%20560027&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Card>
        </RevealBlock>
      </Section>

      {/* Customer Feedback */}
      <Section
        surface="muted"
        backdrop={
          <CorporateSectionBackdrop
            imageSrc={gfsBgBoardroomWalnutImg}
            tone="muted"
            dataPageBg="contact-feedback"
          />
        }
        eyebrow="Customer Feedback"
        title="We Value Your Experience"
        subtitle="Share your feedback with Eagle GFS below. Our Admin team reviews every submission and replies directly to your email."
      >
        <CustomerFeedbackSection />
      </Section>

      {/* Common Questions */}
      <Section
        eyebrow="Common Questions"
        title="Helpful Answers Before You Book"
      >
        <RevealBlock className="max-w-3xl">
          <Accordion items={content.faqs} />
        </RevealBlock>
      </Section>
    </div>
  );
}
