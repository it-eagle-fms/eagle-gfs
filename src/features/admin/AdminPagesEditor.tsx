import { type Dispatch, type SetStateAction, useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhotoField } from '@/components/admin/PhotoField';
import { Button, Card, Input, Textarea } from '@/components/ui';
import { MATERIAL_SINGLE_SHOWCASE_MAP } from '@/constants/material3dDecks';
import {
  DEFAULT_SITE_PHOTOS,
  PRODUCT_PHOTO_MAP,
  SERVICE_PHOTO_MAP,
} from '@/constants/serviceMedia';
import { type ServiceCategory } from '@/constants/servicesData';
import {
  getBlogPostRoute,
  getProductRoute,
  getServiceRoute,
  ROUTES,
} from '@/routes/paths';
import {
  DEFAULT_SITE_CONTENT,
  type SiteContentState,
} from '@/store/siteContentContext';
import { cn } from '@/utils/cn';

type PageSlotId =
  | '01-home'
  | '02-about'
  | '03-services-dir'
  | '04-services-detail'
  | '05-materials-dir'
  | '06-materials-detail'
  | '07-amc'
  | '08-blog'
  | '09-contact'
  | '10-brand';

interface AdminPagesEditorProps {
  draft: SiteContentState;
  setDraft: Dispatch<SetStateAction<SiteContentState>>;
}

interface PageMeta {
  id: PageSlotId;
  num: string;
  title: string;
  routeLabel: string;
  previewTo: string;
  countBadge: (draft: SiteContentState) => string;
}

const EDITABLE_PAGES: readonly PageMeta[] = [
  {
    id: '01-home',
    num: '01',
    title: 'Home Page',
    routeLabel: '/',
    previewTo: ROUTES.HOME,
    countBadge: (d) => `${d.stats.length} stats · ${d.whyChoosePoints.length} points`,
  },
  {
    id: '02-about',
    num: '02',
    title: 'About Us Page',
    routeLabel: '/about',
    previewTo: ROUTES.ABOUT,
    countBadge: (d) => `MD + ${d.teamSection.members.length} team`,
  },
  {
    id: '03-services-dir',
    num: '03',
    title: 'Services Directory',
    routeLabel: '/services',
    previewTo: ROUTES.SERVICES,
    countBadge: () => 'Hero + 3D photos',
  },
  {
    id: '04-services-detail',
    num: '04',
    title: 'All Service Pages',
    routeLabel: '/services/:id',
    previewTo: ROUTES.SERVICES,
    countBadge: (d) => `01–${String(d.services.length).padStart(2, '0')} pages`,
  },
  {
    id: '05-materials-dir',
    num: '05',
    title: 'Materials Directory',
    routeLabel: '/products',
    previewTo: ROUTES.PRODUCTS,
    countBadge: () => 'Hero + 3D photos',
  },
  {
    id: '06-materials-detail',
    num: '06',
    title: 'All Material Pages',
    routeLabel: '/products/:id',
    previewTo: ROUTES.PRODUCTS,
    countBadge: (d) => `01–${String(d.products.length).padStart(2, '0')} pages`,
  },
  {
    id: '07-amc',
    num: '07',
    title: 'AMC Services Page',
    routeLabel: '/amc-services',
    previewTo: ROUTES.AMC_SERVICES,
    countBadge: (d) => `${d.amcPillars.length} AMC pillars`,
  },
  {
    id: '08-blog',
    num: '08',
    title: 'Blog & Articles',
    routeLabel: '/blog',
    previewTo: ROUTES.BLOG,
    countBadge: (d) => `${d.blogArticles.length} articles`,
  },
  {
    id: '09-contact',
    num: '09',
    title: 'Contact & FAQs',
    routeLabel: '/contact',
    previewTo: ROUTES.CONTACT,
    countBadge: (d) => `${d.faqs.length} FAQs + info`,
  },
  {
    id: '10-brand',
    num: '10',
    title: 'Header, Footer & Brand',
    routeLabel: 'Global',
    previewTo: ROUTES.HOME,
    countBadge: () => 'Logo + identity',
  },
];

/**
 * Numbered All-Pages Admin Editor (Pages 01–10) allowing direct editing of every
 * page heading, stat number, card item, FAQ, blog article, AMC pillar, and photo.
 */
export function AdminPagesEditor({ draft, setDraft }: AdminPagesEditorProps) {
  const [selectedPage, setSelectedPage] = useState<PageSlotId>('01-home');
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [selectedProductIdx, setSelectedProductIdx] = useState(0);

  const activeMeta = EDITABLE_PAGES.find((p) => p.id === selectedPage) ?? EDITABLE_PAGES[0];
  const safeSvcIdx = Math.min(selectedServiceIdx, Math.max(0, draft.services.length - 1));
  const safeProdIdx = Math.min(selectedProductIdx, Math.max(0, draft.products.length - 1));
  const activeService = draft.services[safeSvcIdx];
  const activeProduct = draft.products[safeProdIdx];

  return (
    <div data-admin-numbered-pages="true" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Column: Numbered Index of All Editable Pages (01–10) */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <Card padding="md" className="sticky top-24 space-y-2 border-[#D4AF37]/40">
          <div className="border-b border-[var(--border-default)] pb-2.5">
            <h2 className="text-sm font-extrabold tracking-wide text-[#182B49] uppercase dark:text-[#F5E08E]">
              All Website Pages (01–10)
            </h2>
            <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
              Pick a numbered page to edit any text, number, item, or photo.
            </p>
          </div>

          <div className="space-y-1.5">
            {EDITABLE_PAGES.map((page) => {
              const isCurrent = page.id === selectedPage;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => setSelectedPage(page.id)}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-all',
                    isCurrent
                      ? 'border-[#B8860B] bg-[#182B49] text-white shadow-sm'
                      : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[#182B49] hover:border-[#D4AF37] dark:text-white',
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-black tabular-nums',
                        isCurrent
                          ? 'bg-[#D4AF37] text-[#182B49]'
                          : 'bg-[#FFF8E7] text-[#8A6811] dark:bg-[#111E33] dark:text-[#F5E08E]',
                      )}
                    >
                      {page.num}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{page.title}</p>
                      <p
                        className={cn(
                          'truncate text-[10.5px]',
                          isCurrent ? 'text-[#F5E08E]' : 'text-[var(--text-muted)]',
                        )}
                      >
                        {page.routeLabel} · {page.countBadge(draft)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </aside>

      {/* Right Column: Full Editor Workspace for the Selected Numbered Page */}
      <div className="space-y-5 lg:col-span-8 xl:col-span-9">
        <Card padding="md" className="flex flex-wrap items-center justify-between gap-3 border-[#D4AF37]/45 bg-[#FFFDF7] dark:bg-[#141E30]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#182B49] text-sm font-black text-[#F5E08E] tabular-nums">
              {activeMeta.num}
            </span>
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-[#8A6811] uppercase dark:text-[#F5E08E]">
                Page {activeMeta.num} · {activeMeta.routeLabel}
              </p>
              <h3 className="text-h4 font-bold text-[#182B49] dark:text-white">
                {activeMeta.title}
              </h3>
            </div>
          </div>

          <Link
            to={activeMeta.previewTo}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D4AF37]/60 bg-white px-3 text-xs font-bold text-[#182B49] hover:bg-[#FFF8E7] dark:bg-[#182B49] dark:text-[#F5E08E]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Page</span>
          </Link>
        </Card>

        {/* PAGE 01: HOME PAGE */}
        {selectedPage === '01-home' && (
          <div className="space-y-5">
            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                1.1 Hero Banner Headlines &amp; Carousel Photos
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Hero Headline (Top Line)"
                  value={draft.heroTitleLine1}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, heroTitleLine1: e.target.value }))
                  }
                />
                <Input
                  label="Hero Headline (Gold Accent Line)"
                  value={draft.heroTitleLine2}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, heroTitleLine2: e.target.value }))
                  }
                />
              </div>
              <Textarea
                label="Hero Subtitle"
                rows={2}
                value={draft.heroSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, heroSubtitle: e.target.value }))
                }
              />
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {draft.photos.heroSlides.map((src, idx) => (
                  <PhotoField
                    key={`p01-hero-slide-${idx}`}
                    label={`Hero Slide Photo #${idx + 1}`}
                    value={src}
                    defaultValue={DEFAULT_SITE_PHOTOS.heroSlides[idx]}
                    onChange={(url) =>
                      setDraft((p) => {
                        const nextSlides = [...p.photos.heroSlides];
                        nextSlides[idx] = url;
                        return { ...p, photos: { ...p.photos, heroSlides: nextSlides } };
                      })
                    }
                  />
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                1.2 Company Intro &amp; Key Numbers (KPI Counters #1–#{draft.stats.length})
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Input
                  label="Intro Eyebrow"
                  value={draft.homeCopy.introEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Intro Heading"
                  value={draft.homeCopy.introHeading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introHeading: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Intro Gold Highlight"
                  value={draft.homeCopy.introHighlightedHeading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introHighlightedHeading: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Intro Overview Paragraph"
                rows={2}
                value={draft.homeCopy.introParagraph}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, introParagraph: e.target.value },
                  }))
                }
              />

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {draft.stats.map((st, idx) => (
                  <div
                    key={st.id}
                    className="space-y-2 rounded-xl border border-[var(--border-default)] p-3"
                  >
                    <p className="text-[11px] font-bold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                      KPI Number #{idx + 1}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <Input
                        label="Number"
                        type="number"
                        value={String(st.target)}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...st, target: Number(e.target.value) || 0 };
                            return { ...p, stats: next };
                          })
                        }
                      />
                      <Input
                        label="Suffix"
                        value={st.suffix}
                        placeholder="+"
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...st, suffix: e.target.value };
                            return { ...p, stats: next };
                          })
                        }
                      />
                      <Input
                        label="Label"
                        value={st.label}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...st, label: e.target.value };
                            return { ...p, stats: next };
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  1.3 Why Choose Us Cards (#1–#{draft.whyChoosePoints.length})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      whyChoosePoints: [
                        ...p.whyChoosePoints,
                        {
                          title: `Highlight #${p.whyChoosePoints.length + 1}`,
                          description: 'Describe why commercial clients choose Eagle GFS.',
                        },
                      ],
                    }))
                  }
                >
                  Add Point
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Input
                  label="Section Eyebrow"
                  value={draft.homeCopy.whyEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, whyEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Section Title"
                  value={draft.homeCopy.whyTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, whyTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {draft.whyChoosePoints.map((pt, idx) => (
                  <div
                    key={`why-${idx}`}
                    className="space-y-2 rounded-xl border border-[var(--border-default)] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                        Card #{String(idx + 1).padStart(2, '0')}
                      </span>
                      {draft.whyChoosePoints.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              whyChoosePoints: p.whyChoosePoints.filter((_, i) => i !== idx),
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      )}
                    </div>
                    <Input
                      label="Heading"
                      value={pt.title}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.whyChoosePoints];
                          next[idx] = { ...pt, title: e.target.value };
                          return { ...p, whyChoosePoints: next };
                        })
                      }
                    />
                    <Textarea
                      label="Description"
                      rows={2}
                      value={pt.description}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.whyChoosePoints];
                          next[idx] = { ...pt, description: e.target.value };
                          return { ...p, whyChoosePoints: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                1.4 Featured Services &amp; Bottom CTA
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Input
                  label="Services Eyebrow"
                  value={draft.homeCopy.servicesEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Services Heading"
                  value={draft.homeCopy.servicesTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Services Highlight"
                  value={draft.homeCopy.servicesHighlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesHighlightedTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-default)] pt-3 sm:grid-cols-2">
                <Input
                  label="Bottom CTA Eyebrow"
                  value={draft.homeCopy.ctaEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, ctaEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Bottom CTA Heading"
                  value={draft.homeCopy.ctaTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, ctaTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Bottom CTA Subtitle"
                rows={2}
                value={draft.homeCopy.ctaSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, ctaSubtitle: e.target.value },
                  }))
                }
              />
            </Card>
          </div>
        )}

        {/* PAGE 02: ABOUT US PAGE */}
        {selectedPage === '02-about' && (
          <div className="space-y-5">
            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                2.1 About Hero, Boardroom Photo &amp; 3D Panel
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Title Prefix"
                  value={draft.pagesCopy.aboutTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, aboutTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Gold Highlighted Words"
                  value={draft.pagesCopy.aboutHighlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, aboutHighlightedTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="About Hero Description"
                rows={2}
                value={draft.pagesCopy.aboutSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, aboutSubtitle: e.target.value },
                  }))
                }
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <PhotoField
                  label="About Us Corporate Boardroom Photo"
                  value={draft.photos.aboutBoardroom}
                  defaultValue={DEFAULT_SITE_PHOTOS.aboutBoardroom}
                  onChange={(url) =>
                    setDraft((p) => ({ ...p, photos: { ...p.photos, aboutBoardroom: url } }))
                  }
                />
                {draft.photos.heroPanelPhotos.about.map((src, idx) => (
                  <PhotoField
                    key={`p02-panel-${idx}`}
                    label={`About 3D Hero Panel Photo #${idx + 1}`}
                    value={src}
                    defaultValue={DEFAULT_SITE_PHOTOS.heroPanelPhotos.about[idx]}
                    onChange={(url) =>
                      setDraft((p) => {
                        const nextArr = [...p.photos.heroPanelPhotos.about];
                        nextArr[idx] = url;
                        return {
                          ...p,
                          photos: {
                            ...p.photos,
                            heroPanelPhotos: { ...p.photos.heroPanelPhotos, about: nextArr },
                          },
                        };
                      })
                    }
                  />
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                2.2 Managing Director Section
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Managing Director Name"
                  value={draft.mdSection.name}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      mdSection: { ...p.mdSection, name: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Designation"
                  value={draft.mdSection.role}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      mdSection: { ...p.mdSection, role: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Leadership Quote Paragraphs (One per line)"
                rows={4}
                value={draft.mdSection.quoteParagraphs.join('\n')}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    mdSection: {
                      ...p.mdSection,
                      quoteParagraphs: e.target.value
                        .split('\n')
                        .map((l) => l.trim())
                        .filter(Boolean),
                    },
                  }))
                }
              />
              <PhotoField
                label="Managing Director Portrait"
                value={draft.photos.mdPortrait}
                defaultValue={DEFAULT_SITE_PHOTOS.mdPortrait}
                onChange={(url) =>
                  setDraft((p) => ({ ...p, photos: { ...p.photos, mdPortrait: url } }))
                }
              />
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  2.3 Dedicated Team Members (#1–#{draft.teamSection.members.length})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      teamSection: {
                        ...p.teamSection,
                        members: [
                          ...p.teamSection.members,
                          {
                            id: `member-${Date.now()}`,
                            name: `Team Member ${p.teamSection.members.length + 1}`,
                            role: 'FACILITY OPERATIONS',
                            photo: '',
                          },
                        ],
                      },
                    }))
                  }
                >
                  Add Team Member
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Team Eyebrow"
                  value={draft.teamSection.eyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      teamSection: { ...p.teamSection, eyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Team Section Heading"
                  value={draft.teamSection.heading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      teamSection: { ...p.teamSection, heading: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {draft.teamSection.members.map((member, idx) => (
                  <div
                    key={member.id}
                    className="space-y-3 rounded-xl border border-[var(--border-default)] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                        Member #{String(idx + 1).padStart(2, '0')}
                      </span>
                      {draft.teamSection.members.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              teamSection: {
                                ...p.teamSection,
                                members: p.teamSection.members.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <Input
                        label="Name"
                        value={member.name}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.teamSection.members];
                            next[idx] = { ...member, name: e.target.value };
                            return { ...p, teamSection: { ...p.teamSection, members: next } };
                          })
                        }
                      />
                      <Input
                        label="Designation"
                        value={member.role}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.teamSection.members];
                            next[idx] = { ...member, role: e.target.value };
                            return { ...p, teamSection: { ...p.teamSection, members: next } };
                          })
                        }
                      />
                      <Input
                        label="WhatsApp / Phone"
                        value={member.phone ?? ''}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.teamSection.members];
                            next[idx] = { ...member, phone: e.target.value };
                            return { ...p, teamSection: { ...p.teamSection, members: next } };
                          })
                        }
                      />
                      <Input
                        label="Email"
                        value={member.email ?? ''}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.teamSection.members];
                            next[idx] = { ...member, email: e.target.value };
                            return { ...p, teamSection: { ...p.teamSection, members: next } };
                          })
                        }
                      />
                    </div>
                    <PhotoField
                      label={`${member.name} Portrait`}
                      value={member.photo}
                      defaultValue={
                        DEFAULT_SITE_CONTENT.teamSection.members.find((m) => m.id === member.id)?.photo
                      }
                      onChange={(url) =>
                        setDraft((p) => {
                          const next = [...p.teamSection.members];
                          next[idx] = { ...member, photo: url };
                          return { ...p, teamSection: { ...p.teamSection, members: next } };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* PAGE 03: SERVICES DIRECTORY */}
        {selectedPage === '03-services-dir' && (
          <Card padding="lg" className="space-y-4">
            <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
              3.1 Services Directory Hero &amp; 3D Panel Photos
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Input
                label="Title Prefix"
                value={draft.pagesCopy.servicesTitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, servicesTitle: e.target.value },
                  }))
                }
              />
              <Input
                label="Gold Highlighted Words"
                value={draft.pagesCopy.servicesHighlightedTitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, servicesHighlightedTitle: e.target.value },
                  }))
                }
              />
              <Input
                label="Title Suffix"
                value={draft.pagesCopy.servicesTitleSuffix}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, servicesTitleSuffix: e.target.value },
                  }))
                }
              />
            </div>
            <Textarea
              label="Services Hero Description"
              rows={2}
              value={draft.pagesCopy.servicesSubtitle}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  pagesCopy: { ...p.pagesCopy, servicesSubtitle: e.target.value },
                }))
              }
            />
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {draft.photos.heroPanelPhotos.services.map((src, idx) => (
                <PhotoField
                  key={`p03-panel-${idx}`}
                  label={`Services 3D Hero Panel Photo #${idx + 1}`}
                  value={src}
                  defaultValue={DEFAULT_SITE_PHOTOS.heroPanelPhotos.services[idx]}
                  onChange={(url) =>
                    setDraft((p) => {
                      const nextArr = [...p.photos.heroPanelPhotos.services];
                      nextArr[idx] = url;
                      return {
                        ...p,
                        photos: {
                          ...p.photos,
                          heroPanelPhotos: { ...p.photos.heroPanelPhotos, services: nextArr },
                        },
                      };
                    })
                  }
                />
              ))}
            </div>
          </Card>
        )}

        {/* PAGE 04: ALL 12 INDIVIDUAL SERVICE PAGES */}
        {selectedPage === '04-services-detail' && (
          <div className="space-y-4">
            <Card padding="md" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  Select Service Page by Number (01–{String(draft.services.length).padStart(2, '0')})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() => {
                    const nextIdx = draft.services.length;
                    setDraft((p) => ({
                      ...p,
                      services: [
                        ...p.services,
                        {
                          id: `custom-service-${Date.now()}`,
                          title: `New Service #${nextIdx + 1}`,
                          category: 'mep' as Exclude<ServiceCategory, 'all'>,
                          categoryLabel: 'Electrical & Plumbing',
                          shortDesc: 'Describe the work provided by our technical team.',
                          deliverables: ['Inspection & scope confirmation', 'Scheduled site execution'],
                          sla: 'Scheduled Visit',
                        },
                      ],
                    }));
                    setSelectedServiceIdx(nextIdx);
                  }}
                >
                  Add Service Page
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {draft.services.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceIdx(idx)}
                    className={cn(
                      'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-bold transition-all',
                      idx === safeSvcIdx
                        ? 'border-[#B8860B] bg-[#182B49] text-[#F5E08E]'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[#182B49] hover:border-[#D4AF37] dark:text-white',
                    )}
                  >
                    <span className="shrink-0 tabular-nums opacity-80">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{svc.title}</span>
                  </button>
                ))}
              </div>
            </Card>

            {activeService && (
              <Card padding="lg" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-[#B8860B] uppercase">
                      Service Page #{String(safeSvcIdx + 1).padStart(2, '0')} · {getServiceRoute(activeService.id)}
                    </p>
                    <h4 className="text-h4 font-bold text-[var(--text-heading)]">
                      {activeService.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to={getServiceRoute(activeService.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> View Live
                    </Link>
                    {draft.services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraft((p) => ({
                            ...p,
                            services: p.services.filter((_, i) => i !== safeSvcIdx),
                          }));
                          setSelectedServiceIdx(Math.max(0, safeSvcIdx - 1));
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    label="Service Title"
                    value={activeService.title}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.services];
                        next[safeSvcIdx] = { ...activeService, title: e.target.value };
                        return { ...p, services: next };
                      })
                    }
                  />
                  <Input
                    label="Category Label"
                    value={activeService.categoryLabel}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.services];
                        next[safeSvcIdx] = { ...activeService, categoryLabel: e.target.value };
                        return { ...p, services: next };
                      })
                    }
                  />
                  <Input
                    label="Badge / Turnaround"
                    value={activeService.sla}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.services];
                        next[safeSvcIdx] = { ...activeService, sla: e.target.value };
                        return { ...p, services: next };
                      })
                    }
                  />
                </div>
                <Textarea
                  label="Service Summary Description"
                  rows={3}
                  value={activeService.shortDesc}
                  onChange={(e) =>
                    setDraft((p) => {
                      const next = [...p.services];
                      next[safeSvcIdx] = { ...activeService, shortDesc: e.target.value };
                      return { ...p, services: next };
                    })
                  }
                />
                <Textarea
                  label="Deliverables (One per line)"
                  rows={4}
                  value={activeService.deliverables.join('\n')}
                  onChange={(e) =>
                    setDraft((p) => {
                      const next = [...p.services];
                      next[safeSvcIdx] = {
                        ...activeService,
                        deliverables: e.target.value
                          .split('\n')
                          .map((l) => l.trim())
                          .filter(Boolean),
                      };
                      return { ...p, services: next };
                    })
                  }
                />
                <PhotoField
                  label={`${activeService.title} Hero & Card Photo`}
                  value={
                    draft.photos.services[activeService.id] ??
                    SERVICE_PHOTO_MAP[activeService.id] ??
                    DEFAULT_SITE_PHOTOS.heroSlides[0]
                  }
                  defaultValue={SERVICE_PHOTO_MAP[activeService.id]}
                  onChange={(url) =>
                    setDraft((p) => ({
                      ...p,
                      photos: {
                        ...p.photos,
                        services: { ...p.photos.services, [activeService.id]: url },
                      },
                    }))
                  }
                />
              </Card>
            )}
          </div>
        )}

        {/* PAGE 05: MATERIALS DIRECTORY */}
        {selectedPage === '05-materials-dir' && (
          <Card padding="lg" className="space-y-4">
            <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
              5.1 Materials Directory Hero &amp; 3D Panel Photos
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Input
                label="Title Prefix"
                value={draft.pagesCopy.productsTitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, productsTitle: e.target.value },
                  }))
                }
              />
              <Input
                label="Gold Highlighted Words"
                value={draft.pagesCopy.productsHighlightedTitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, productsHighlightedTitle: e.target.value },
                  }))
                }
              />
              <Input
                label="Title Suffix"
                value={draft.pagesCopy.productsTitleSuffix}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, productsTitleSuffix: e.target.value },
                  }))
                }
              />
            </div>
            <Textarea
              label="Materials Hero Description"
              rows={2}
              value={draft.pagesCopy.productsSubtitle}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  pagesCopy: { ...p.pagesCopy, productsSubtitle: e.target.value },
                }))
              }
            />
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {draft.photos.heroPanelPhotos.products.map((src, idx) => (
                <PhotoField
                  key={`p05-panel-${idx}`}
                  label={`Materials 3D Hero Panel Photo #${idx + 1}`}
                  value={src}
                  defaultValue={DEFAULT_SITE_PHOTOS.heroPanelPhotos.products[idx]}
                  onChange={(url) =>
                    setDraft((p) => {
                      const nextArr = [...p.photos.heroPanelPhotos.products];
                      nextArr[idx] = url;
                      return {
                        ...p,
                        photos: {
                          ...p.photos,
                          heroPanelPhotos: { ...p.photos.heroPanelPhotos, products: nextArr },
                        },
                      };
                    })
                  }
                />
              ))}
            </div>
          </Card>
        )}

        {/* PAGE 06: ALL 11 MATERIAL DETAIL PAGES */}
        {selectedPage === '06-materials-detail' && (
          <div className="space-y-4">
            <Card padding="md" className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  Select Material Page by Number (01–{String(draft.products.length).padStart(2, '0')})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() => {
                    const nextIdx = draft.products.length;
                    setDraft((p) => ({
                      ...p,
                      products: [
                        ...p.products,
                        {
                          id: `custom-material-${Date.now()}`,
                          title: `New Material Category #${nextIdx + 1}`,
                          tagline: 'Genuine commercial supplies delivered cleanly.',
                          items: ['Commercial grade items', 'Bulk recurring delivery'],
                        },
                      ],
                    }));
                    setSelectedProductIdx(nextIdx);
                  }}
                >
                  Add Material Page
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {draft.products.map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedProductIdx(idx)}
                    className={cn(
                      'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-bold transition-all',
                      idx === safeProdIdx
                        ? 'border-[#B8860B] bg-[#182B49] text-[#F5E08E]'
                        : 'border-[var(--border-default)] bg-[var(--bg-surface)] text-[#182B49] hover:border-[#D4AF37] dark:text-white',
                    )}
                  >
                    <span className="shrink-0 tabular-nums opacity-80">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{cat.title}</span>
                  </button>
                ))}
              </div>
            </Card>

            {activeProduct && (
              <Card padding="lg" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-[#B8860B] uppercase">
                      Material Page #{String(safeProdIdx + 1).padStart(2, '0')} · {getProductRoute(activeProduct.id)}
                    </p>
                    <h4 className="text-h4 font-bold text-[var(--text-heading)]">
                      {activeProduct.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to={getProductRoute(activeProduct.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> View Live
                    </Link>
                    {draft.products.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraft((p) => ({
                            ...p,
                            products: p.products.filter((_, i) => i !== safeProdIdx),
                          }));
                          setSelectedProductIdx(Math.max(0, safeProdIdx - 1));
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>

                <Input
                  label="Category Title"
                  value={activeProduct.title}
                  onChange={(e) =>
                    setDraft((p) => {
                      const next = [...p.products];
                      next[safeProdIdx] = { ...activeProduct, title: e.target.value };
                      return { ...p, products: next };
                    })
                  }
                />
                <Textarea
                  label="Category Tagline"
                  rows={2}
                  value={activeProduct.tagline}
                  onChange={(e) =>
                    setDraft((p) => {
                      const next = [...p.products];
                      next[safeProdIdx] = { ...activeProduct, tagline: e.target.value };
                      return { ...p, products: next };
                    })
                  }
                />
                <Textarea
                  label="Supplied Product Items (One per line)"
                  rows={4}
                  value={activeProduct.items.join('\n')}
                  onChange={(e) =>
                    setDraft((p) => {
                      const next = [...p.products];
                      next[safeProdIdx] = {
                        ...activeProduct,
                        items: e.target.value
                          .split('\n')
                          .map((l) => l.trim())
                          .filter(Boolean),
                      };
                      return { ...p, products: next };
                    })
                  }
                />
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <PhotoField
                    label={`${activeProduct.title} Hero 3D Showroom Photo`}
                    value={
                      draft.photos.materialShowcases?.[activeProduct.id] ??
                      MATERIAL_SINGLE_SHOWCASE_MAP[activeProduct.id]?.src ??
                      ''
                    }
                    defaultValue={MATERIAL_SINGLE_SHOWCASE_MAP[activeProduct.id]?.src}
                    onChange={(url) =>
                      setDraft((p) => ({
                        ...p,
                        photos: {
                          ...p.photos,
                          materialShowcases: {
                            ...(p.photos.materialShowcases ?? {}),
                            [activeProduct.id]: url,
                          },
                        },
                      }))
                    }
                  />
                  <PhotoField
                    label={`${activeProduct.title} Directory Card Photo`}
                    value={
                      draft.photos.products[activeProduct.id] ??
                      PRODUCT_PHOTO_MAP[activeProduct.id] ??
                      DEFAULT_SITE_PHOTOS.electricalGallery[0]
                    }
                    defaultValue={PRODUCT_PHOTO_MAP[activeProduct.id]}
                    onChange={(url) =>
                      setDraft((p) => ({
                        ...p,
                        photos: {
                          ...p.photos,
                          products: { ...p.photos.products, [activeProduct.id]: url },
                        },
                      }))
                    }
                  />
                </div>
              </Card>
            )}
          </div>
        )}

        {/* PAGE 07: AMC SERVICES PAGE */}
        {selectedPage === '07-amc' && (
          <div className="space-y-5">
            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                7.1 AMC Services Hero &amp; Campus Photo
              </h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="AMC Title Prefix"
                  value={draft.pagesCopy.coverageTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, coverageTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="AMC Gold Highlight"
                  value={draft.pagesCopy.coverageHighlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, coverageHighlightedTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="AMC Hero Subtitle"
                rows={2}
                value={draft.pagesCopy.coverageSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, coverageSubtitle: e.target.value },
                  }))
                }
              />
              <PhotoField
                label="AMC Campus Feature Photo"
                value={draft.photos.coverageCampus}
                defaultValue={DEFAULT_SITE_PHOTOS.coverageCampus}
                onChange={(url) =>
                  setDraft((p) => ({ ...p, photos: { ...p.photos, coverageCampus: url } }))
                }
              />
            </Card>

            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                7.2 All {draft.amcPillars.length} AMC Preventive Pillars (#01–#0{draft.amcPillars.length})
              </h4>
              <div className="space-y-4">
                {draft.amcPillars.map((pillar, idx) => (
                  <div
                    key={pillar.number}
                    className="space-y-3 rounded-xl border border-[var(--border-default)] p-4"
                  >
                    <p className="text-xs font-extrabold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                      AMC Pillar #{pillar.number} — {pillar.title}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Input
                        label="Pillar Title"
                        value={pillar.title}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.amcPillars];
                            next[idx] = { ...pillar, title: e.target.value };
                            return { ...p, amcPillars: next };
                          })
                        }
                      />
                      <Input
                        label="Collapsed Tab Label"
                        value={pillar.collapsedLabel}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.amcPillars];
                            next[idx] = { ...pillar, collapsedLabel: e.target.value };
                            return { ...p, amcPillars: next };
                          })
                        }
                      />
                      <Input
                        label="Benefit Highlight"
                        value={pillar.benefit}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.amcPillars];
                            next[idx] = { ...pillar, benefit: e.target.value };
                            return { ...p, amcPillars: next };
                          })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Input
                        label="Schedule Cadence Label"
                        value={pillar.scheduleLabel}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.amcPillars];
                            next[idx] = { ...pillar, scheduleLabel: e.target.value };
                            return { ...p, amcPillars: next };
                          })
                        }
                      />
                      <Input
                        label="Response Support Label"
                        value={pillar.responseLabel}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.amcPillars];
                            next[idx] = { ...pillar, responseLabel: e.target.value };
                            return { ...p, amcPillars: next };
                          })
                        }
                      />
                    </div>
                    <Textarea
                      label="Card Summary"
                      rows={2}
                      value={pillar.description}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.amcPillars];
                          next[idx] = { ...pillar, description: e.target.value };
                          return { ...p, amcPillars: next };
                        })
                      }
                    />
                    <Textarea
                      label="Full Elaboration Details"
                      rows={3}
                      value={pillar.elaboration}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.amcPillars];
                          next[idx] = { ...pillar, elaboration: e.target.value };
                          return { ...p, amcPillars: next };
                        })
                      }
                    />
                    <Textarea
                      label="4 Core Scope Bullets (One per line)"
                      rows={4}
                      value={pillar.scope.join('\n')}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.amcPillars];
                          next[idx] = {
                            ...pillar,
                            scope: e.target.value
                              .split('\n')
                              .map((l) => l.trim())
                              .filter(Boolean),
                          };
                          return { ...p, amcPillars: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* PAGE 08: BLOG & ARTICLES */}
        {selectedPage === '08-blog' && (
          <div className="space-y-5">
            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                8.1 Blog Index Page Header
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Input
                  label="Hero Badge"
                  value={draft.blogCopy.badge}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      blogCopy: { ...p.blogCopy, badge: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Main Heading"
                  value={draft.blogCopy.title}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      blogCopy: { ...p.blogCopy, title: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Gold Highlight"
                  value={draft.blogCopy.highlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      blogCopy: { ...p.blogCopy, highlightedTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Blog Subtitle"
                rows={2}
                value={draft.blogCopy.subtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    blogCopy: { ...p.blogCopy, subtitle: e.target.value },
                  }))
                }
              />
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  8.2 All Blog Articles (#01–#{String(draft.blogArticles.length).padStart(2, '0')})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      blogArticles: [
                        ...p.blogArticles,
                        {
                          slug: `facility-article-${Date.now()}`,
                          title: `Facility Insights Guide #${p.blogArticles.length + 1}`,
                          seoTitle: `Facility Insights Guide | Eagle GFS`,
                          seoDescription:
                            'Practical facility management and procurement article from Eagle GFS.',
                          category: 'Facility Care',
                          publishedAt: new Date().toISOString().slice(0, 10),
                          readingTime: '4 min read',
                          excerpt: 'Summary of practical building upkeep recommendations.',
                          keywords: ['facility maintenance', 'Eagle GFS'],
                          intro: 'Introduction paragraph for this facility article.',
                          sections: [
                            {
                              heading: 'Key Takeaways',
                              paragraphs: ['Practical site guidance and planning points.'],
                            },
                          ],
                          relatedLinks: [{ label: 'Contact Eagle GFS', to: ROUTES.CONTACT }],
                        },
                      ],
                    }))
                  }
                >
                  Add Article
                </Button>
              </div>
              <div className="space-y-4">
                {draft.blogArticles.map((article, idx) => (
                  <div
                    key={article.slug}
                    className="space-y-3 rounded-xl border border-[var(--border-default)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                        Article #{String(idx + 1).padStart(2, '0')} · {article.publishedAt}
                      </span>
                      <div className="flex items-center gap-3">
                        <Link
                          to={getBlogPostRoute(article.slug)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
                        >
                          <ExternalLink className="h-3 w-3" /> Open Article
                        </Link>
                        {draft.blogArticles.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((p) => ({
                                ...p,
                                blogArticles: p.blogArticles.filter((_, i) => i !== idx),
                              }))
                            }
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                          >
                            <Trash2 className="h-3 w-3" /> Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Input
                        label="Article Title"
                        value={article.title}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.blogArticles];
                            next[idx] = { ...article, title: e.target.value };
                            return { ...p, blogArticles: next };
                          })
                        }
                      />
                      <Input
                        label="Reading Time"
                        value={article.readingTime}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.blogArticles];
                            next[idx] = { ...article, readingTime: e.target.value };
                            return { ...p, blogArticles: next };
                          })
                        }
                      />
                      <Input
                        label="Published Date"
                        value={article.publishedAt}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.blogArticles];
                            next[idx] = { ...article, publishedAt: e.target.value };
                            return { ...p, blogArticles: next };
                          })
                        }
                      />
                    </div>
                    <Textarea
                      label="Card Excerpt"
                      rows={2}
                      value={article.excerpt}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.blogArticles];
                          next[idx] = { ...article, excerpt: e.target.value };
                          return { ...p, blogArticles: next };
                        })
                      }
                    />
                    <Textarea
                      label="Opening Intro Paragraph"
                      rows={3}
                      value={article.intro}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.blogArticles];
                          next[idx] = { ...article, intro: e.target.value };
                          return { ...p, blogArticles: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* PAGE 09: CONTACT & FAQS PAGE */}
        {selectedPage === '09-contact' && (
          <div className="space-y-5">
            <Card padding="lg" className="space-y-4">
              <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                9.1 Contact Hero, Office Details &amp; 3D Panel
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Input
                  label="Title Prefix"
                  value={draft.pagesCopy.contactTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, contactTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Gold Highlighted Words"
                  value={draft.pagesCopy.contactHighlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, contactHighlightedTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Title Suffix"
                  value={draft.pagesCopy.contactTitleSuffix}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, contactTitleSuffix: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Contact Hero Description"
                rows={2}
                value={draft.pagesCopy.contactSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    pagesCopy: { ...p.pagesCopy, contactSubtitle: e.target.value },
                  }))
                }
              />
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <Input
                  label="Phone Number"
                  value={draft.phone}
                  onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))}
                />
                <Input
                  label="Contact Email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
                />
                <Input
                  label="Working Hours"
                  value={draft.hours}
                  onChange={(e) => setDraft((p) => ({ ...p, hours: e.target.value }))}
                />
                <Input
                  label="Office Address"
                  value={draft.address}
                  onChange={(e) => setDraft((p) => ({ ...p, address: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {draft.photos.heroPanelPhotos.contact.map((src, idx) => (
                  <PhotoField
                    key={`p09-panel-${idx}`}
                    label={`Contact 3D Hero Panel Photo #${idx + 1}`}
                    value={src}
                    defaultValue={DEFAULT_SITE_PHOTOS.heroPanelPhotos.contact[idx]}
                    onChange={(url) =>
                      setDraft((p) => {
                        const nextArr = [...p.photos.heroPanelPhotos.contact];
                        nextArr[idx] = url;
                        return {
                          ...p,
                          photos: {
                            ...p.photos,
                            heroPanelPhotos: { ...p.photos.heroPanelPhotos, contact: nextArr },
                          },
                        };
                      })
                    }
                  />
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
                  9.2 Common Questions / FAQs (#01–#{String(draft.faqs.length).padStart(2, '0')})
                </h4>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      faqs: [
                        ...p.faqs,
                        {
                          id: `faq-${Date.now()}`,
                          title: `Question #${p.faqs.length + 1}`,
                          content: 'Provide a clear, factual answer for prospective clients.',
                        },
                      ],
                    }))
                  }
                >
                  Add FAQ
                </Button>
              </div>
              <div className="space-y-3">
                {draft.faqs.map((faq, idx) => (
                  <div
                    key={faq.id}
                    className="space-y-2 rounded-xl border border-[var(--border-default)] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#8A6811] uppercase dark:text-[#F5E08E]">
                        FAQ #{String(idx + 1).padStart(2, '0')}
                      </span>
                      {draft.faqs.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              faqs: p.faqs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      )}
                    </div>
                    <Input
                      label="Question"
                      value={faq.title}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.faqs];
                          next[idx] = { ...faq, title: e.target.value };
                          return { ...p, faqs: next };
                        })
                      }
                    />
                    <Textarea
                      label="Answer"
                      rows={2}
                      value={faq.content}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.faqs];
                          next[idx] = { ...faq, content: e.target.value };
                          return { ...p, faqs: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* PAGE 10: BRAND, HEADER & FOOTER */}
        {selectedPage === '10-brand' && (
          <Card padding="lg" className="space-y-4">
            <h4 className="text-sm font-extrabold text-[#B8860B] uppercase">
              10.1 Header, Footer &amp; Brand Logo Settings
            </h4>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label="Brand Short Name"
                value={draft.brand.name}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    brand: { ...p.brand, name: e.target.value },
                  }))
                }
              />
              <Input
                label="Brand Tagline"
                value={draft.brand.tagline}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    brand: { ...p.brand, tagline: e.target.value },
                  }))
                }
              />
            </div>
            <Input
              label="Full Legal Company Name"
              value={draft.brand.legalName}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  brand: { ...p.brand, legalName: e.target.value },
                }))
              }
            />
            <Textarea
              label="Footer Brand Summary"
              rows={3}
              value={draft.brand.footerDescription}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  brand: { ...p.brand, footerDescription: e.target.value },
                }))
              }
            />
            <PhotoField
              label="Brand Logo Emblem"
              hint="Updates Header, Footer, Splash Intro & 3D Hero Emblem"
              value={draft.photos.brandLogo}
              defaultValue={DEFAULT_SITE_PHOTOS.brandLogo}
              onChange={(url) =>
                setDraft((p) => ({ ...p, photos: { ...p.photos, brandLogo: url } }))
              }
            />
          </Card>
        )}
      </div>
    </div>
  );
}
