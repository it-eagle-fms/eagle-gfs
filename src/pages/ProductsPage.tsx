import { type FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Package,
  Phone,
} from 'lucide-react';
import {
  gfsBgDeskFlatlayImg,
  gfsBgStudioWorkstationsImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { HeroVisual3DPanel } from '@/components/common/HeroVisual3DPanel';
import {
  Button,
  Container,
  Input,
  Modal,
  RevealBlock,
  Section,
  Select,
  Textarea,
} from '@/components/ui';
import { MaterialsShowcase } from '@/features/products/MaterialsShowcase';
import { SupplyChainShowcase } from '@/features/products/SupplyChainShowcase';
import { buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import { ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';

export default function ProductsPage() {
  usePageSeo({
    title: 'Office Material Suppliers in Bangalore | Eagle GFS',
    description:
      'Consolidate purchasing with Eagle GFS—office material suppliers in Bangalore for electricals, plumbing, housekeeping, stationery, pantry, and safety tools.',
    canonicalPath: ROUTES.PRODUCTS,
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: ROUTES.HOME },
      { name: 'Materials Supply', path: ROUTES.PRODUCTS },
    ]),
  });
  const { hash } = useLocation();
  const { content } = useSiteContent();
  const PRODUCT_SUPPLY_CATEGORIES = content.products;
  const hashCategoryId = hash.replace(/^#/, '');
  const matchedHashCategory = PRODUCT_SUPPLY_CATEGORIES.find(
    (cat) => cat.id === hashCategoryId,
  );
  const [selectedCategory, setSelectedCategory] = useState(
    matchedHashCategory?.title ?? PRODUCT_SUPPLY_CATEGORIES[0].title,
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | undefined>(
    matchedHashCategory?.id,
  );

  useEffect(() => {
    const target = PRODUCT_SUPPLY_CATEGORIES.find(
      (cat) => cat.id === hash.replace(/^#/, ''),
    );
    if (target) {
      setSelectedCategoryId(target.id);
      setSelectedCategory(target.title);
    } else {
      setSelectedCategoryId(undefined);
    }
  }, [hash, PRODUCT_SUPPLY_CATEGORIES]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<InquiryDeliveryResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const openQuoteModal = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    setDeliveryResult(null);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get('materialQuoteName') ?? '').trim();
    const email = String(data.get('materialQuoteEmail') ?? '').trim();
    const phone = String(data.get('materialQuotePhone') ?? '').trim();
    if (name.length < 2 || !notes.trim()) {
      setFormError('Please enter your name/company and required items.');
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
        source: 'ProductsPage',
        intent: 'quote',
        name,
        phone,
        email,
        category: selectedCategory,
        details: notes.trim(),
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
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-9 text-[#182B49] md:py-12 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={gfsBgStudioWorkstationsImg}
          tone="hero"
          priority
          dataPageBg="products-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="projects" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'Materials Supply' }]} className="mb-5" />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 text-[13px] font-semibold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  Materials Supply
                </span>
                <span className="inline-flex items-center rounded-full border border-[#182B49]/15 bg-white/80 px-3.5 py-1 text-[13px] font-semibold text-[#334155] dark:border-[#D4AF37]/35 dark:bg-[#182B49] dark:text-slate-200">
                  {PRODUCT_SUPPLY_CATEGORIES.length} Supply Categories
                </span>
              </div>

              <h1 className="text-display text-[#182B49] dark:text-white">
                {content.pagesCopy.productsTitle}{' '}
                <span className="eg-gold-text-light dark:eg-gold-text">
                  {content.pagesCopy.productsHighlightedTitle}
                </span>{' '}
                {content.pagesCopy.productsTitleSuffix}
              </h1>

              <p className="text-body-lg mt-4 text-slate-600 dark:text-slate-300">
                {content.pagesCopy.productsSubtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => openQuoteModal(PRODUCT_SUPPLY_CATEGORIES[0].title)}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
                <Link
                  to={ROUTES.SERVICES}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#D4AF37]/65 bg-white px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] sm:w-auto dark:bg-[#182B49] dark:text-white dark:hover:bg-[#1e3558]"
                >
                  Explore Our Services
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[#182B49]/20 px-5 text-[15px] font-semibold text-[#182B49] transition-colors hover:border-[#B8860B] hover:text-[#8A6811] sm:w-auto dark:border-[#D4AF37]/40 dark:text-white dark:hover:text-[#F5E08E]"
                >
                  Contact Our Team
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroVisual3DPanel variant="products" />
            </div>
          </div>
        </Container>
      </section>

      {/* Product Supply Categories (Deep Navy & Metallic Gold Arched Showcase) */}
      <div className="eg-gold-bar" aria-hidden="true" />
      <Section
        surface="muted"
        eyebrow="What We Supply"
        title="Consolidated Materials Supply Across 11 Essential Categories"
      >
        <MaterialsShowcase
          categories={PRODUCT_SUPPLY_CATEGORIES}
          mode="products"
          selectedCategoryId={selectedCategoryId}
          onRequestQuote={(item) => openQuoteModal(item.title)}
        />
      </Section>

      {/* Procurement & Supply Chain Visualization */}
      <SupplyChainShowcase compact />

      {/* Bottom CTA */}
      <Section
        surface="muted"
        backdrop={
          <CorporateSectionBackdrop
            imageSrc={gfsBgDeskFlatlayImg}
            tone="muted"
            dataPageBg="products-cta"
          />
        }
      >
        <RevealBlock className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-h2 text-[var(--text-heading)]">
              Need Combined Procurement &amp; Maintenance Scheduling?
            </h2>
            <p className="text-body mt-2 text-[var(--text-body)]">
              Share your monthly consumables checklist or book a complimentary site visit
              to streamline building maintenance and bulk deliveries together.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openQuoteModal(PRODUCT_SUPPLY_CATEGORIES[0].title)}
            >
              Get a Quote
            </Button>
            <Link
              to={ROUTES.CONTACT}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-[15px] font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--color-primary-500)] hover:text-[var(--text-primary-link)] sm:w-auto"
            >
              Request a Free Site Visit
            </Link>
          </div>
        </RevealBlock>
      </Section>

      {/* Bulk Supply Quote Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Get a Materials Quote"
        description="Share your required items or regular supply needs and we will send a clear quote."
      >
        {deliveryResult ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-h4 text-[var(--text-heading)]">
              {deliveryResult.status === 'delivered'
                ? 'Materials Inquiry Submitted'
                : 'Send Your Materials Quote Request'}
            </h3>
            <p className="text-small mt-2 text-[var(--text-muted)]">
              {deliveryResult.status === 'delivered'
                ? `Your materials inquiry for ${selectedCategory} has been transmitted to our server.`
                : `Server submission is offline in preview mode. Use WhatsApp or Email below to send your ${selectedCategory} list directly:`}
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
              <Button onClick={() => setIsModalOpen(false)}>Close</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Your Name / Company Name"
              name="materialQuoteName"
              placeholder="Enter your name or company"
              required
            />
            <Input
              label="Email Address"
              name="materialQuoteEmail"
              type="email"
              placeholder="name@company.com"
              leftIcon={<Mail className="h-4 w-4" />}
              required
            />
            <Input
              label="Phone Number"
              name="materialQuotePhone"
              type="tel"
              placeholder="Your contact number"
              leftIcon={<Phone className="h-4 w-4" />}
              required
            />
            <Select
              label="Materials Category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              options={PRODUCT_SUPPLY_CATEGORIES.map((c) => ({
                label: c.title,
                value: c.title,
              }))}
            />
            <Textarea
              label="Items & Quantities Needed"
              placeholder="List the products, approximate quantities, or delivery frequency..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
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
              Privacy note: Details submitted here are used solely to prepare your materials quote.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Get a Quote'}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
