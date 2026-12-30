import { ArrowRight, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { RevealBlock } from '@/components/ui';
import {
  CUSTOMER_ROW_1,
  CUSTOMER_ROW_2,
  type CustomerBrand,
} from '@/features/home/customerBrandList';
import { CustomerLogoGraphic } from '@/features/home/CustomerLogos';
import { ROUTES } from '@/routes/paths';

function CustomerMarqueeRow({
  customers,
  duration,
  reverse = false,
}: {
  customers: readonly CustomerBrand[];
  duration: string;
  reverse?: boolean;
}) {
  return (
    <div className="group relative overflow-hidden py-1.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#111E33] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#111E33] to-transparent sm:w-16"
      />

      <div
        style={{ animationDuration: duration }}
        className={`${
          reverse ? 'animate-eg-marquee-brands-reverse' : 'animate-eg-marquee-brands'
        } flex w-max items-center gap-5 group-hover:[animation-play-state:paused] sm:gap-7`}
      >
        {[...customers, ...customers].map((customer, idx) => {
          const isDuplicate = idx >= customers.length;
          return (
            <div
              key={`${customer.id}-${idx}`}
              aria-hidden={isDuplicate ? true : undefined}
              title={isDuplicate ? undefined : customer.name}
              className="flex h-[102px] min-w-[216px] shrink-0 items-center justify-center rounded-2xl border-2 border-[#D4AF37]/45 bg-white px-5 shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F5E08E] sm:h-[114px] sm:min-w-[248px]"
            >
              <CustomerLogoGraphic customer={customer} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Large, running corporate customer logo marquee showcasing Eagle GFS clients
 * from the company profile on the Home page.
 */
export function PartnerBrandsMarquee() {
  return (
    <RevealBlock delay={0.08}>
      <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/55 bg-[linear-gradient(135deg,#0B1628_0%,#182B49_60%,#111E33_100%)] p-5 text-white shadow-[0_18px_44px_rgba(17,30,51,0.22)] sm:p-7">
        <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />
        <ElectricalBackdrop variant="page" className="pointer-events-none opacity-10" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#F5E08E] ring-1 ring-[#D4AF37]/50">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-h4 font-extrabold tracking-tight text-white sm:text-[21px]">
                  Our Trusted Corporate &amp; Enterprise Customers
                </h3>
                <p className="text-xs text-slate-300">
                  43+ Corporate Parks, IT Campuses, Hospitals, Hotels &amp; Malls Served Across India
                </p>
              </div>
            </div>
            <Link
              to={ROUTES.CONTACT}
              className="eg-gold-underline inline-flex items-center gap-1.5 text-xs font-bold text-[#F5E08E] transition-colors hover:text-white sm:text-[13px]"
            >
              <span>Request a Site Visit</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            <CustomerMarqueeRow customers={CUSTOMER_ROW_1} duration="95s" />
            <CustomerMarqueeRow customers={CUSTOMER_ROW_2} duration="100s" reverse />
          </div>
        </div>
      </div>
    </RevealBlock>
  );
}
