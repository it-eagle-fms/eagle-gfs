import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { gfsBgLobbyNavyImg } from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import {
  MATERIAL_HERO_BACKDROP_MAP,
  MATERIAL_SINGLE_SHOWCASE_MAP,
  MATERIAL_STAGE_THEMES,
} from '@/constants/material3dDecks';
import { Material3DPhotoStage } from '@/features/products/Material3DPhotoStage';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { CategoryBrandShowcase } from '@/components/common/BrandLogoCard';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import {
  Button,
  Container,
  Input,
  Modal,
  Section,
  Textarea,
} from '@/components/ui';
import { MATERIAL_BRAND_MAP } from '@/constants/materialBrands';
import { PRODUCT_ICON_MAP } from '@/constants/serviceIcons';
import { PRODUCT_GALLERY_MAP, PRODUCT_PHOTO_MAP } from '@/constants/serviceMedia';
import { PRODUCT_DETAIL_SUPPLEMENT } from '@/features/products/productDetailsExtra';
import { ProductRunningMarqueeBox } from '@/features/products/ProductRunningMarqueeBox';
import { ProcurementAdvantageShowcase } from '@/features/products/ProcurementAdvantageShowcase';
import { SuppliedItems3DShowcase } from '@/features/products/SuppliedItems3DShowcase';
import { siteConfig } from '@/constants/siteConfig';
import {
  buildBreadcrumbJsonLd,
  buildProductCategoryJsonLd,
  usePageSeo,
} from '@/hooks/usePageSeo';
import NotFoundPage from '@/pages/NotFoundPage';
import { getProductRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import {
  dispatchInquiry,
  type InquiryDeliveryResult,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';

export default function ProductDetailPage() {
  const { productId = '' } = useParams<{ productId: string }>();
  const { content } = useSiteContent();
  const category = content.products.find((item) => item.id === productId);
  const seoSupplement = category ? PRODUCT_DETAIL_SUPPLEMENT[category.id] : undefined;

  usePageSeo({
    title:
      seoSupplement?.seoTitle ??
      (category ? `${category.title} | Eagle GFS Materials` : 'Material Category Not Found'),
    description:
      seoSupplement?.seoDescription ??
      category?.tagline ??
      'Commercial material supply category from Eagle GFS — Global Facility Solution Pvt. Ltd.',
    canonicalPath: category ? getProductRoute(category.id) : ROUTES.PRODUCTS,
    noIndex: !category,
    jsonLd: category
      ? [
          buildProductCategoryJsonLd({
            name: category.title,
            description: seoSupplement?.seoDescription ?? category.tagline,
            path: getProductRoute(category.id),
            items: category.items,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: ROUTES.HOME },
            { name: 'Materials Supply', path: ROUTES.PRODUCTS },
            { name: category.title, path: getProductRoute(category.id) },
          ]),
        ]
      : undefined,
  });

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<InquiryDeliveryResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  if (!category) {
    return <NotFoundPage />;
  }

  const CategoryIcon = PRODUCT_ICON_MAP[category.id] ?? Package;
  const mainPhoto =
    content.photos.products[category.id] ?? PRODUCT_PHOTO_MAP[category.id];
  const isCustomAssetUrl = (src: string) =>
    src.startsWith('data:') || /^https?:\/\//i.test(src);
  const customUploadedElectricalGallery = (
    content.photos.electricalGallery ?? []
  ).filter(isCustomAssetUrl);
  const runningProductPhotos = Array.from(
    new Set([
      ...(PRODUCT_GALLERY_MAP[category.id] ?? []),
      ...(category.id === 'electricals-lightings'
        ? customUploadedElectricalGallery
        : mainPhoto && isCustomAssetUrl(mainPhoto)
          ? [mainPhoto]
          : []),
    ]),
  );
  const heroBackdropSrc =
    MATERIAL_HERO_BACKDROP_MAP[category.id] ?? mainPhoto;
  const baseSinglePhoto = MATERIAL_SINGLE_SHOWCASE_MAP[category.id];
  const customShowcaseSrc = content.photos.materialShowcases?.[category.id];
  const heroSinglePhoto = baseSinglePhoto
    ? {
        ...baseSinglePhoto,
        src: customShowcaseSrc || baseSinglePhoto.src,
      }
    : customShowcaseSrc
      ? {
          src: customShowcaseSrc,
          label: category.title,
          alt: `${category.title} showcase display by Eagle GFS`,
        }
      : undefined;
  const stageTheme =
    MATERIAL_STAGE_THEMES[category.id] ?? MATERIAL_STAGE_THEMES['electricals-lightings'];
  const relatedCategories = content.products
    .filter((item) => item.id !== category.id)
    .slice(0, 3);

  const whatsappDirectUrl = `https://wa.me/${content.phoneHref.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${siteConfig.name}, I need a wholesale quote for ${category.title}.`,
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
    const name = String(data.get('prodQuoteName') ?? '').trim();
    const company = String(data.get('prodQuoteCompany') ?? '').trim();
    const email = String(data.get('prodQuoteEmail') ?? '').trim();
    const phone = String(data.get('prodQuotePhone') ?? '').trim();
    const details = String(data.get('prodQuoteDetails') ?? '').trim();

    if (name.length < 2 || !details) {
      setFormError('Please enter your name and item requirements.');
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
        source: `ProductDetailPage:${category.id}`,
        intent: 'quote',
        name,
        company,
        phone,
        email,
        category: category.title,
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
      {/* Dedicated Material Category Banner */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/60 py-8 text-[#182B49] md:py-12 dark:bg-[#0D1627]/65 dark:text-white">
        {heroBackdropSrc && (
          <CorporateSectionBackdrop
            imageSrc={heroBackdropSrc}
            tone="hero"
            priority
            dataPageBg={`product-detail-hero-${category.id}`}
          />
        )}
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="projects" tone="light" />

        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Materials Supply', to: ROUTES.PRODUCTS },
              { label: category.title },
            ]}
            className="mb-6"
          />

          <div
            aria-hidden="true"
            style={{ background: stageTheme.glowGradient }}
            className="pointer-events-none absolute inset-0 z-0 opacity-85"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Desktop Column — Category-Themed Editorial Narrative & Supply Specs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 lg:col-span-7"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span
                  style={{
                    borderColor: `${stageTheme.accentHex}75`,
                    background: `linear-gradient(135deg, ${stageTheme.accentHex} 0%, ${stageTheme.secondaryHex} 100%)`,
                  }}
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[12.5px] font-bold text-white shadow-sm"
                >
                  <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{stageTheme.badgeText}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-white/95 px-3.5 py-1 text-[12.5px] font-semibold text-[#182B49] dark:bg-[#182B49] dark:text-slate-200">
                  <Truck className="h-3.5 w-3.5 text-[#8A6811] dark:text-[#F5E08E]" aria-hidden="true" />
                  <span>Bulk &amp; Scheduled Delivery</span>
                </span>
              </div>

              <h1 className="text-display text-[#182B49] dark:text-white">
                {seoSupplement?.h1Heading ?? category.title}
              </h1>

              <p className="text-body-lg mt-4 font-medium text-slate-700 dark:text-slate-200">
                {category.tagline}
              </p>
              <p className="text-body mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
                {seoSupplement?.introParagraph ??
                  `Supplied across Bengaluru and client sites by ${content.brand.legalName}. Consolidate your ${category.title.toLowerCase()} procurement alongside routine building maintenance under one single vendor account.`}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleOpenQuote}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request Bulk Quote
                </Button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[#16A34A] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#15803D] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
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

            {/* Right Desktop Column — Spatial Asymmetric 3D Showroom Pedestal With 3 Live Animations */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              data-product-supply-brief={category.id}
              className="order-2 lg:col-span-5"
            >
              {heroSinglePhoto && (
                <Material3DPhotoStage
                  categoryId={category.id}
                  categoryTitle={category.title}
                  highlights={category.items}
                  photo={heroSinglePhoto}
                  theme={stageTheme}
                />
              )}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Supplied Product Items */}
      <Section
        eyebrow="Supplied Items"
        title={`Products Available Under ${category.title}`}
        subtitle="Commercial and institutional grades packed and delivered cleanly to match your facility checklist."
      >
        {runningProductPhotos.length > 0 && (
          <div className="mb-8">
            <ProductRunningMarqueeBox
              categoryId={category.id}
              categoryTitle={category.title}
              photos={runningProductPhotos}
              altTexts={seoSupplement?.galleryAlts}
              onRequestQuote={handleOpenQuote}
            />
          </div>
        )}

        <SuppliedItems3DShowcase
          categoryId={category.id}
          categoryTitle={category.title}
          items={category.items}
          itemDescriptions={seoSupplement?.itemDescriptions}
          theme={stageTheme}
          onRequestQuote={handleOpenQuote}
        />

        {(MATERIAL_BRAND_MAP[category.id]?.length ?? 0) > 0 && (
          <div className="mt-8">
            <CategoryBrandShowcase
              title={`${category.title} — Partner Brands Supplied`}
              subtitle={`Genuine OEM supplies across ${MATERIAL_BRAND_MAP[category.id].length} trusted brands for ${category.title}.`}
              brandIds={MATERIAL_BRAND_MAP[category.id]}
              direction="right"
              actionTo={ROUTES.PRODUCTS}
              actionLabel="Browse All Categories"
            />
          </div>
        )}
      </Section>

      {/* Procurement Advantages */}
      <div className="eg-gold-bar" aria-hidden="true" />
      <Section
        surface="muted"
        eyebrow="Procurement Advantage"
        title="Simplified Ordering & Reliable Fulfillment"
      >
        <ProcurementAdvantageShowcase
          categoryId={category.id}
          theme={stageTheme}
        />
      </Section>

      {/* Related Supply Categories */}
      <Section
        eyebrow="Other Supply Categories"
        title="Explore More GFS Materials"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedCategories.map((rel) => {
            const relPhoto = PRODUCT_PHOTO_MAP[rel.id];
            return (
              <Link
                key={rel.id}
                to={getProductRoute(rel.id)}
                className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/40 bg-[var(--bg-surface)] shadow-[var(--eg-shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-[var(--eg-shadow-card-hover)]"
              >
                <div>
                  {relPhoto && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#182B49]">
                      <img
                        src={relPhoto}
                        alt={rel.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-h4 font-bold text-[#182B49] group-hover:text-[#8A6811] dark:text-white dark:group-hover:text-[#F5E08E]">
                      {rel.title}
                    </h3>
                    <p className="text-small mt-2 line-clamp-2 text-[var(--text-body)]">
                      {rel.tagline}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <span className="eg-gold-underline inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6811] dark:text-[#F5E08E]">
                    <span>View Category</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="relative mt-10 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#182B49] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <CorporateSectionBackdrop
            imageSrc={gfsBgLobbyNavyImg}
            tone="navy"
            dataPageBg="product-detail-cta"
          />
          <div className="relative z-10">
            <h2 className="text-h3 text-white">Order {category.title} in Bulk</h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Share your monthly requirement list for itemized pricing from our Bengaluru supply team.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Button onClick={handleOpenQuote} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Get a Quote
            </Button>
            <Link
              to={ROUTES.SERVICES}
              className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 text-xs font-semibold text-[#F5E08E] transition-colors hover:bg-[#D4AF37]/25"
            >
              <span>View Maintenance Services</span>
            </Link>
            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Materials</span>
            </Link>
          </div>
        </div>
      </Section>

      {/* Quote Request Modal */}
      <Modal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        title={`Request Quote: ${category.title}`}
        description={category.tagline}
      >
        {deliveryResult ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--status-success-bg)] text-[var(--status-success-text)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-h4 text-[var(--text-heading)]">
              {deliveryResult.status === 'delivered'
                ? 'Materials Quote Submitted'
                : 'Send Your Materials Request'}
            </h3>
            <p className="text-small mt-2 text-[var(--text-muted)]">
              {deliveryResult.status === 'delivered'
                ? `Your request for ${category.title} has been submitted.`
                : `Server submission is offline in preview mode. Send your ${category.title} request via WhatsApp or Email below:`}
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
              name="prodQuoteName"
              placeholder="Enter your name"
              required
            />
            <Input
              label="Company / Property Name"
              name="prodQuoteCompany"
              placeholder="Office, hotel, plant, or building name"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Email Address"
                name="prodQuoteEmail"
                type="email"
                placeholder="name@company.com"
                leftIcon={<Mail className="h-4 w-4" />}
                required
              />
              <Input
                label="Phone Number"
                name="prodQuotePhone"
                type="tel"
                placeholder="Your phone number"
                leftIcon={<Phone className="h-4 w-4" />}
                required
              />
            </div>
            <Textarea
              label="Items & Quantities"
              name="prodQuoteDetails"
              placeholder={`List items and approximate quantities under ${category.title}...`}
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
