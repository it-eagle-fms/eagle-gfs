import { Amc3DAccordionShowcase } from '@/features/amc/Amc3DAccordionShowcase';
import {
  buildBreadcrumbJsonLd,
  buildServiceJsonLd,
  usePageSeo,
} from '@/hooks/usePageSeo';
import { ROUTES } from '@/routes/paths';

export default function CoveragePage() {
  usePageSeo({
    title: 'Annual Maintenance Contract for Office | Eagle GFS',
    description:
      'Protect your Bangalore office with an Annual Maintenance Contract (AMC) from Eagle GFS covering HVAC, UPS, fire alarms, DG sets, and electrical panels.',
    canonicalPath: ROUTES.AMC_SERVICES,
    jsonLd: [
      buildServiceJsonLd({
        name: 'Annual Maintenance Contract Services (AMC)',
        serviceType: 'Commercial Preventive Facility Maintenance',
        description:
          'Structured commercial maintenance solutions and facility maintenance management covering HVAC systems, online UPS and inverters, fire alarm systems, diesel generators, and electrical panels.',
        path: ROUTES.AMC_SERVICES,
      }),
      buildBreadcrumbJsonLd([
        { name: 'Home', path: ROUTES.HOME },
        { name: 'AMC Services', path: ROUTES.AMC_SERVICES },
      ]),
    ],
  });

  return (
    <div>
      {/* Interactive 3D Our AMC Services Accordion Deck */}
      <Amc3DAccordionShowcase />
    </div>
  );
}
