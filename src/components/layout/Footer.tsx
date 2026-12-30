import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileDown, Loader2, Mail } from 'lucide-react';
import { Container } from '@/components/ui';
import { getProductRoute, getServiceRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';
import { downloadCompanyBrochure } from '@/utils/brochureGenerator';
import {
  dispatchSubscriber,
  isValidEmail,
  type SubscriberDeliveryResult,
} from '@/utils/inquiryDelivery';

export function Footer() {
  const { content } = useSiteContent();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subResult, setSubResult] = useState<SubscriberDeliveryResult | null>(null);
  const [subError, setSubError] = useState<string | null>(null);

  const handleSubscribe = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!isValidEmail(email)) {
      setSubError('Please enter a valid work email address.');
      return;
    }
    setSubError(null);
    setIsSubmitting(true);
    const result = await dispatchSubscriber(email, content.email);
    setIsSubmitting(false);
    if (result.status === 'error') {
      setSubError(result.errorMessage ?? 'Unable to subscribe right now.');
      return;
    }
    setSubResult(result);
    setEmail('');
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative border-t border-[#D4AF37]/20 bg-[#F8FAFC] pt-0 pb-24 text-[#475569] [content-visibility:auto] [contain-intrinsic-size:auto_360px] sm:pb-24 dark:bg-[#0D1627] dark:text-slate-300"
    >
      <div className="eg-gold-bar mb-7 sm:mb-10" aria-hidden="true" />
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.45fr_1fr_0.9fr] lg:gap-10">
          {/* Brand Logo + Quick Contact Note */}
          <div className="max-w-sm">
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1 ring-2 ring-[#D4AF37]/75">
                <img
                  src={content.photos.brandLogo}
                  alt={`${content.brand.name} logo`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <span className="block font-[var(--font-heading)] text-lg font-bold text-[#182B49] dark:text-white">
                  {content.brand.name}
                </span>
                <span className="block text-[10px] font-semibold tracking-widest text-[#75540C] uppercase dark:text-[#F5E08E]">
                  {content.brand.tagline}
                </span>
              </div>
            </Link>
            <p className="text-small mt-3 text-[#475569] dark:text-slate-300">
              {content.brand.footerDescription}
            </p>
            <div className="mt-3 space-y-1 text-xs text-[#475569] dark:text-slate-300">
              <p className="text-[#75540C] dark:text-[#F5E08E]">{content.hours}</p>
              <p>
                <a
                  href={`tel:${content.phoneHref}`}
                  className="font-semibold text-[#182B49] hover:text-[#75540C] dark:text-white dark:hover:text-[#F5E08E]"
                >
                  {content.phone}
                </a>{' '}
                &middot;{' '}
                <a
                  href={`mailto:${content.email}`}
                  className="hover:text-[#75540C] dark:hover:text-[#F5E08E]"
                >
                  {content.email}
                </a>
              </p>
              <p className="leading-relaxed text-[#475569] dark:text-slate-400">
                {content.address}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-caption font-semibold tracking-wider text-[#75540C] uppercase dark:text-[#F5E08E]">
                Stay Connected
              </p>
              {subResult?.status === 'delivered' ? (
                <p className="text-small mt-2.5 inline-flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Subscribed! Our team has received your work email.
                </p>
              ) : subResult?.status === 'no-server' ? (
                <div className="mt-2.5 rounded-[var(--radius-md)] border border-[#D4AF37]/45 bg-[#FFF8E7] p-3 text-xs text-[#182B49] dark:bg-[#182B49] dark:text-slate-200">
                  <p className="font-semibold">
                    Email saved in browser! You can also send it directly:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={subResult.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#182B49] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#111e33] dark:bg-[#D4AF37] dark:text-[#182B49]"
                    >
                      <Mail className="h-3 w-3" aria-hidden="true" />
                      <span>Email {content.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubResult(null)}
                      className="cursor-pointer text-[11px] font-semibold underline"
                    >
                      Change Email
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <form onSubmit={handleSubscribe} aria-label="Email updates signup" className="mt-2.5 flex gap-2">
                    <label htmlFor="footer-work-email" className="sr-only">
                      Work email address
                    </label>
                    <input
                      id="footer-work-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      aria-label="Work email address"
                      disabled={isSubmitting}
                      className="h-10 min-w-0 flex-1 rounded-full border border-[#D4AF37]/40 bg-white px-4 text-sm text-[#182B49] placeholder:text-[#64748B] focus:border-[#B8860B] focus:outline-none disabled:opacity-60 dark:bg-[#182B49] dark:text-white dark:placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-label="Submit email"
                      className="eg-btn-gold inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </form>
                  {subError && (
                    <p role="alert" className="mt-1.5 text-[11.5px] font-medium text-red-600 dark:text-red-400">
                      {subError}
                    </p>
                  )}
                  <p className="mt-2 text-[11px] text-[#475569] dark:text-slate-400">
                    Used strictly for Eagle GFS service &amp; supply follow-ups.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* All Services */}
          <div>
            <h2 className="text-small font-semibold tracking-wider text-[#8A6811] uppercase dark:text-[#F5E08E]">
              Our Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
              {content.services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={getServiceRoute(service.id)}
                    className="eg-gold-underline inline-block text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials Supply */}
          <div>
            <h2 className="text-small font-semibold tracking-wider text-[#8A6811] uppercase dark:text-[#F5E08E]">
              Materials Supply
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
              {content.products.map((product) => (
                <li key={product.id}>
                  <Link
                    to={getProductRoute(product.id)}
                    className="eg-gold-underline inline-block text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                  >
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h2 className="text-small font-semibold tracking-wider text-[#8A6811] uppercase dark:text-[#F5E08E]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to={ROUTES.HOME}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.ABOUT}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.SERVICES}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.PRODUCTS}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Materials Supply
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.AMC_SERVICES}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  AMC Services
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.BLOG}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Facility Insights Blog
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CONTACT}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.ADMIN}
                  className="text-[#475569] transition-colors hover:text-[#8A6811] dark:text-slate-300 dark:hover:text-[#F5E08E]"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4AF37]/25 pt-6 text-xs text-[#475569] sm:flex-row sm:items-center dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {content.brand.legalName}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={downloadCompanyBrochure}
              className="eg-gold-underline inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#75540C] transition-colors hover:text-[#182B49] dark:text-[#F5E08E] dark:hover:text-white"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Brochure</span>
            </button>
            <Link to={ROUTES.SERVICES} className="eg-gold-underline transition-colors hover:text-[#182B49] dark:hover:text-[#F5E08E]">
              Explore Our Services
            </Link>
            <Link to={ROUTES.PRODUCTS} className="eg-gold-underline transition-colors hover:text-[#182B49] dark:hover:text-[#F5E08E]">
              View Materials
            </Link>
            <Link to={ROUTES.CONTACT} className="eg-gold-underline transition-colors hover:text-[#182B49] dark:hover:text-[#F5E08E]">
              Get a Quote
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
