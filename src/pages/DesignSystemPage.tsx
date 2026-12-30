import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Hammer,
  Mail,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  Container,
  Input,
  Modal,
  RatingStars,
  Section,
  Select,
  Skeleton,
  Tabs,
  Textarea,
} from '@/components/ui';
import {
  BREAKPOINTS,
  CORE_BRAND_COLORS,
  type ColorTokenSpec,
  NEUTRAL_COLORS,
  PRIMARY_COLORS,
  RADIUS_SCALE,
  SHADOW_TOKENS,
  SPACING_SCALE,
  TYPOGRAPHY_SCALE,
} from '@/constants/designTokens';
import { useTheme } from '@/store/themeContext';

function SwatchGrid({ tokens }: { tokens: ColorTokenSpec[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {tokens.map((token) => (
        <div
          key={token.name}
          className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-surface)]"
        >
          <div
            className="h-20 w-full border-b border-[var(--border-default)]"
            style={{ backgroundColor: token.hex }}
          />
          <div className="p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-small font-semibold text-[var(--text-heading)]">
                {token.name}
              </span>
              <code className="text-caption font-mono text-[var(--text-muted)]">
                {token.hex}
              </code>
            </div>
            <p className="text-caption mt-1 text-[var(--text-muted)]">{token.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const SERVICE_OPTIONS = [
  { label: 'Electrical Services', value: 'electrical' },
  { label: 'Electronics Repair', value: 'electronics' },
  { label: 'Custom Carpentry', value: 'carpentry' },
  { label: 'Plumbing & Fixtures', value: 'plumbing' },
];

const FAQ_ITEMS = [
  {
    id: 'warranty',
    title: 'Do Eagle GFS repairs include a workmanship guarantee?',
    content:
      'Yes. Every electrical, plumbing, electronics, and carpentry job is backed by a 12-month workmanship guarantee and transparent upfront pricing.',
  },
  {
    id: 'certification',
    title: 'Are technicians licensed and background-checked?',
    content:
      'All Eagle GFS specialists hold verified trade certifications, active liability insurance, and pass multi-step background checks before visiting your property.',
  },
  {
    id: 'referral',
    title: 'How does the Refer a Friend reward work?',
    content:
      'Share your unique referral link with neighbors or local businesses. Once their first service completes, both of you receive a verified service credit.',
  },
];

export default function DesignSystemPage() {
  const { theme, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [interactiveRating, setInteractiveRating] = useState(4);
  const [notes, setNotes] = useState(
    'Panel upgrade and living room dimmer switch installation.',
  );
  const [selectedService, setSelectedService] = useState('electrical');

  const tabItems = [
    {
      id: 'electrical',
      label: 'Electrical',
      icon: <Zap className="h-4 w-4" />,
      badge: '4.9',
      content: (
        <p className="text-body text-[var(--text-body)]">
          Code-compliant panel upgrades, recessed lighting, circuit diagnostics,
          and surge protection for homes and commercial suites.
        </p>
      ),
    },
    {
      id: 'electronics',
      label: 'Electronics',
      icon: <Cpu className="h-4 w-4" />,
      content: (
        <p className="text-body text-[var(--text-body)]">
          Smart home hubs, commercial AV setups, security cameras, and precision appliance
          board diagnostics.
        </p>
      ),
    },
    {
      id: 'carpentry',
      label: 'Carpentry',
      icon: <Hammer className="h-4 w-4" />,
      content: (
        <p className="text-body text-[var(--text-body)]">
          Custom cabinetry, structural trim, door alignment, and office build-outs
          finished to showroom precision.
        </p>
      ),
    },
    {
      id: 'plumbing',
      label: 'Plumbing',
      icon: <Wrench className="h-4 w-4" />,
      content: (
        <p className="text-body text-[var(--text-body)]">
          Leak detection, water heater installation, pipe repiping, and fixture upgrades
          with clean drop-cloth protection.
        </p>
      ),
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <Section
        surface="muted"
        animate={false}
        className="py-12 md:py-16"
        headerClassName="mb-0 max-w-none"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="top-rated">Top Rated</Badge>
              <Badge variant="primary">Design System v1.0</Badge>
            </div>
            <h1 className="text-h1 text-[var(--text-heading)]">Eagle GFS Design System</h1>
            <p className="text-body mt-3 text-[var(--text-muted)]">
              Interactive preview of every color token, typography scale, spacing rule,
              dark-mode CSS variable, and reusable UI component.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              onClick={toggleTheme}
              leftIcon={
                theme === 'light' ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4" />
                )
              }
            >
              {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            </Button>
          </div>
        </div>

        <nav
          aria-label="Design system sections"
          className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-default)] pt-6 text-sm"
        >
          {[
            { label: 'Colors', href: '#colors' },
            { label: 'Typography', href: '#typography' },
            { label: 'Spacing, Radius & Shadows', href: '#scale' },
            { label: 'UI Components', href: '#components' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-[var(--radius-full)] border border-[var(--border-default)] bg-white px-3.5 py-1.5 text-slate-600 transition-colors hover:border-[#B8860B] hover:text-[#8A6811]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Section>

      {/* Colors */}
      <Section
        id="colors"
        eyebrow="01 / Color Palette"
        title="Brand, Semantic & Neutral Tokens"
        subtitle="Mapped to CSS variables with automatic WCAG AA contrast adjustments in both light and dark modes."
      >
        <div className="space-y-10">
          <div>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Primary Scale</h3>
            <SwatchGrid tokens={PRIMARY_COLORS} />
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-h4 text-[var(--text-heading)]">
                Navy, Accent &amp; Status
              </h3>
              <span className="text-caption rounded-[var(--radius-full)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--text-muted)]">
                Rule: accent-500 (#F59E0B) is reserved strictly for star ratings &amp; Top
                Rated badges
              </span>
            </div>
            <SwatchGrid tokens={CORE_BRAND_COLORS} />
          </div>

          <div>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Neutral Scale</h3>
            <SwatchGrid tokens={NEUTRAL_COLORS} />
          </div>

          <div>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">
              Active Theme Semantic Tokens ({theme} mode)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: '--bg-page', bg: 'var(--bg-page)', desc: 'Page canvas' },
                { label: '--bg-surface', bg: 'var(--bg-surface)', desc: 'Card & modal surface' },
                {
                  label: '--bg-surface-muted',
                  bg: 'var(--bg-surface-muted)',
                  desc: 'Subtle fill',
                },
                { label: '--bg-tint', bg: 'var(--bg-tint)', desc: 'Primary soft tint' },
              ].map((item) => (
                <Card key={item.label} padding="sm">
                  <div
                    className="h-14 rounded-[var(--radius-md)] border border-[var(--border-default)]"
                    style={{ backgroundColor: item.bg }}
                  />
                  <code className="text-small mt-3 block font-mono font-semibold text-[var(--text-heading)]">
                    {item.label}
                  </code>
                  <p className="text-caption text-[var(--text-muted)]">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Typography */}
      <Section
        id="typography"
        surface="muted"
        eyebrow="02 / Typography"
        title="Poppins Headings & Inter Body"
        subtitle="Responsive display and H1 scaling on mobile with clear hierarchy across every screen size."
      >
        <Card padding="none" className="divide-y divide-[var(--border-default)]">
          {TYPOGRAPHY_SCALE.map((item) => (
            <div
              key={item.token}
              className="flex flex-col justify-between gap-4 p-6 lg:flex-row lg:items-center"
            >
              <div className="min-w-52 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-small font-semibold text-[var(--text-heading)]">
                    {item.token}
                  </span>
                  <code className="text-caption rounded bg-[var(--bg-surface-muted)] px-2 py-0.5 font-mono text-[var(--text-muted)]">
                    .{item.className}
                  </code>
                </div>
                <p className="text-caption mt-1 text-[var(--text-muted)]">
                  {item.font} ({item.weights}) &middot; {item.sizeLineHeight}
                </p>
                {item.mobileNote && (
                  <p className="text-caption text-[var(--text-primary-link)]">
                    {item.mobileNote}
                  </p>
                )}
              </div>

              <div className={`${item.className} text-[var(--text-heading)]`}>
                Trusted craftsmanship for every home &amp; business.
              </div>
            </div>
          ))}
        </Card>
      </Section>

      {/* Spacing, Radii, Shadows & Breakpoints */}
      <Section
        id="scale"
        eyebrow="03 / Layout & Elevation"
        title="Spacing, Radius, Shadows & Breakpoints"
        subtitle="Built on a 4px spacing grid, 1200px container max-width, and blue-tinted elevation shadows."
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Spacing */}
          <Card>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">
              4px Spacing Scale
            </h3>
            <div className="space-y-3">
              {SPACING_SCALE.map((px) => (
                <div key={px} className="flex items-center gap-4">
                  <code className="text-caption w-14 shrink-0 font-mono text-[var(--text-muted)]">
                    {px}px
                  </code>
                  <div
                    className="h-3 rounded-[var(--radius-full)] bg-[var(--primary-main)]"
                    style={{ width: `${Math.min(px * 2, 256)}px` }}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Radii */}
          <Card>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Border Radii</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {RADIUS_SCALE.map((rad) => (
                <div
                  key={rad.name}
                  className="flex flex-col items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-tint)] p-4 text-center"
                  style={{ borderRadius: `var(${rad.cssVar})` }}
                >
                  <span className="text-small font-semibold text-[var(--text-heading)]">
                    {rad.name}
                  </span>
                  <code className="text-caption font-mono text-[var(--text-muted)]">
                    {rad.value}
                  </code>
                </div>
              ))}
            </div>
          </Card>

          {/* Shadows */}
          <Card>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Elevation Shadows</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SHADOW_TOKENS.map((shadow) => (
                <Card
                  key={shadow.name}
                  hoverLift={shadow.name === 'card-hover'}
                  padding="md"
                  className="border-[var(--border-default)]"
                >
                  <p className="text-small font-semibold text-[var(--text-heading)]">
                    shadow-{shadow.name}
                  </p>
                  <p className="text-caption mt-1 text-[var(--text-muted)]">
                    {shadow.name === 'card-hover'
                      ? 'Hover this card to preview lift & shadow'
                      : 'Default surface elevation'}
                  </p>
                </Card>
              ))}
            </div>
          </Card>

          {/* Breakpoints & Container */}
          <Card>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">
              Breakpoints &amp; Layout Rules
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BREAKPOINTS.map((bp) => (
                <div
                  key={bp.name}
                  className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface-muted)] px-3 py-2"
                >
                  <span className="text-small font-semibold text-[var(--text-heading)]">
                    {bp.name}
                  </span>
                  <p className="text-caption font-mono text-[var(--text-muted)]">
                    &ge; {bp.minWidth}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-small mt-4 text-[var(--text-muted)]">
              Section padding: <strong className="text-[var(--text-heading)]">64px</strong>{' '}
              mobile / <strong className="text-[var(--text-heading)]">96px</strong> desktop.
              Container max-width:{' '}
              <strong className="text-[var(--text-heading)]">1360px</strong> with{' '}
              <strong className="text-[var(--text-heading)]">16px / 24px / 32px</strong>{' '}
              responsive padding.
            </p>
          </Card>
        </div>
      </Section>

      {/* Components Showcase */}
      <Section
        id="components"
        surface="muted"
        eyebrow="04 / Component Library"
        title="Reusable UI Primitives"
        subtitle="Every component from /src/components/ui in its interactive variants, sizes, and states."
      >
        <div className="space-y-12">
          {/* 1. Buttons */}
          <Card>
            <h3 className="text-h4 mb-5 text-[var(--text-heading)]">Button</h3>
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="primary" isLoading>
                  Booking...
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-default)] pt-5">
                <Button size="sm" leftIcon={<Phone className="h-3.5 w-3.5" />}>
                  Small (sm)
                </Button>
                <Button size="md" leftIcon={<ShieldCheck className="h-4 w-4" />}>
                  Medium (md)
                </Button>
                <Button size="lg" rightIcon={<Sparkles className="h-4 w-4" />}>
                  Large (lg)
                </Button>
              </div>
            </div>
          </Card>

          {/* 2. Badges & RatingStars & Avatars */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Badge</h3>
              <div className="flex flex-wrap gap-2.5">
                <Badge variant="top-rated">Top Rated</Badge>
                <Badge variant="primary">Licensed Trade</Badge>
                <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                  Verified Pro
                </Badge>
                <Badge variant="neutral">Same-Day Slot</Badge>
                <Badge variant="error">Emergency Only</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Badge variant="top-rated" size="md">
                  Top Rated 2026
                </Badge>
                <Badge variant="primary" size="md">
                  12-Mo Guarantee
                </Badge>
              </div>
            </Card>

            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">RatingStars</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-caption mb-1 text-[var(--text-muted)]">
                    Fractional Read-Only + Count
                  </p>
                  <RatingStars rating={4.8} showValue reviewCount={384} />
                </div>
                <div>
                  <p className="text-caption mb-1 text-[var(--text-muted)]">
                    Interactive Selector ({interactiveRating}/5)
                  </p>
                  <RatingStars
                    rating={interactiveRating}
                    size="lg"
                    interactive
                    onChange={setInteractiveRating}
                  />
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Avatar</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar name="Marcus Vance" size="sm" verified />
                <Avatar name="Elena Rostova" size="md" verified />
                <Avatar name="David Chen" size="lg" verified />
                <Avatar name="Eagle GFS" size="xl" />
              </div>
              <p className="text-caption mt-4 text-[var(--text-muted)]">
                Supports initials fallback and verified technician checkmark.
              </p>
            </Card>
          </div>

          {/* 3. Cards (hover lift) */}
          <div>
            <h3 className="text-h4 mb-4 text-[var(--text-heading)]">
              Card (Hover Lift &amp; Standard)
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Card hoverLift>
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="top-rated">Top Rated</Badge>
                  <RatingStars rating={4.9} size="sm" showValue />
                </div>
                <h4 className="text-h4 text-[var(--text-heading)]">
                  Electrical Upgrades
                </h4>
                <p className="text-small mt-2 text-[var(--text-body)]">
                  Hover to preview smooth Framer Motion lift and elevated brand shadow.
                </p>
              </Card>

              <Card hoverLift>
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="success">Guaranteed</Badge>
                  <RatingStars rating={4.8} size="sm" showValue />
                </div>
                <h4 className="text-h4 text-[var(--text-heading)]">
                  Plumbing Diagnostics
                </h4>
                <p className="text-small mt-2 text-[var(--text-body)]">
                  Upfront flat-rate quotes before work begins with spotless cleanup.
                </p>
              </Card>

              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <Badge variant="neutral">Static Card</Badge>
                </div>
                <h4 className="text-h4 text-[var(--text-heading)]">
                  Standard Surface Card
                </h4>
                <p className="text-small mt-2 text-[var(--text-body)]">
                  Default elevation without hover lift for static content containers.
                </p>
              </Card>
            </div>
          </div>

          {/* 4. Form Controls */}
          <Card>
            <h3 className="text-h4 mb-5 text-[var(--text-heading)]">
              Input, Select &amp; Textarea
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Input
                label="Email Address"
                type="email"
                placeholder="alex@company.com"
                leftIcon={<Mail className="h-4 w-4" />}
                hint="We will send your verified service quote here."
                required
              />
              <Input
                label="Phone Number (Error State)"
                type="tel"
                defaultValue="555-01"
                leftIcon={<Phone className="h-4 w-4" />}
                error="Please enter a valid 10-digit phone number."
              />
              <Select
                label="Service Category"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                options={SERVICE_OPTIONS}
                hint="Choose the primary trade required for your visit."
              />
              <Input
                label="Referral Code (Disabled)"
                value="EAGLE-FRIEND-25"
                disabled
                hint="Applied automatically via referral link."
              />
              <div className="md:col-span-2">
                <Textarea
                  label="Project Scope"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={240}
                  showCount
                  hint="Include room location or urgent timing details."
                />
              </div>
            </div>
          </Card>

          {/* 5. Tabs & Accordion */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Tabs</h3>
              <div className="space-y-8">
                <div>
                  <p className="text-caption mb-2 text-[var(--text-muted)]">
                    Underline Variant
                  </p>
                  <Tabs items={tabItems} variant="underline" />
                </div>
                <div>
                  <p className="text-caption mb-2 text-[var(--text-muted)]">
                    Pill Variant
                  </p>
                  <Tabs items={tabItems.slice(0, 3)} variant="pill" />
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Accordion</h3>
              <Accordion items={FAQ_ITEMS} defaultOpenIds={['warranty']} />
            </Card>
          </div>

          {/* 6. Modal, Container & Section + Skeleton */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="text-h4 mb-3 text-[var(--text-heading)]">
                Modal &amp; Container / Section
              </h3>
              <p className="text-small mb-5 text-[var(--text-body)]">
                Accessible Framer Motion dialog with Escape-key and backdrop dismissal,
                scroll locking, and semantic slots.
              </p>
              <Button onClick={() => setIsModalOpen(true)}>
                Open Refer a Friend Modal
              </Button>

              <div className="mt-6 rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] p-4">
                <Container className="rounded-[var(--radius-sm)] bg-[var(--bg-tint)] py-3 text-center">
                  <span className="text-caption font-semibold text-[var(--text-primary-link)]">
                    Container (max-width: 1360px, responsive horizontal padding)
                  </span>
                </Container>
              </div>
            </Card>

            <Card>
              <h3 className="text-h4 mb-4 text-[var(--text-heading)]">Skeleton</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Skeleton variant="circle" width={44} height={44} />
                    <div className="flex-1">
                      <Skeleton variant="text" lines={2} />
                    </div>
                  </div>
                  <Skeleton variant="rect" height={72} />
                </div>
                <Skeleton variant="card" />
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Interactive Modal Instance */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Refer a Friend to Eagle GFS"
        description="Earn an exclusive service reward when your friend completes their first certified booking."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>Send Invite</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Colleague Name"
            placeholder="Facility Coordinator"
            required
          />
          <Input
            label="Colleague Email"
            type="email"
            placeholder="facilities@company.com"
            leftIcon={<Mail className="h-4 w-4" />}
            required
          />
        </div>
      </Modal>
    </div>
  );
}
