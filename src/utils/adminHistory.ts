import {
  type AdminFieldDiff,
  type AdminHistoryEntry,
  type SiteContentState,
} from '@/store/siteContentContext';

function jsonEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function formatPhotoLabel(src: string): string {
  if (!src) return '(none)';
  if (src.startsWith('data:')) return 'Uploaded custom image';
  const clean = src.split('?')[0];
  const file = clean.split('/').pop();
  return file || src;
}

function collectStringDiffs<T extends Record<string, string>>(
  diffs: AdminFieldDiff[],
  category: string,
  prev: T,
  next: T,
  fields: readonly [keyof T, string][],
) {
  for (const [key, label] of fields) {
    const before = prev[key] ?? '';
    const after = next[key] ?? '';
    if (before !== after) {
      diffs.push({
        category,
        label,
        before: before || '(empty)',
        after: after || '(empty)',
      });
    }
  }
}

function pushPhotoDiff(
  diffs: AdminFieldDiff[],
  label: string,
  beforeUrl: string | undefined,
  afterUrl: string | undefined,
) {
  const b = beforeUrl ?? '';
  const a = afterUrl ?? '';
  if (b === a) return;
  diffs.push({
    category: 'Photos & Media',
    label,
    before: formatPhotoLabel(b),
    after: formatPhotoLabel(a),
    isPhoto: true,
    beforePhoto: b,
    afterPhoto: a,
  });
}

/**
 * Computes exact Before -> After field & photo diffs between two CMS states.
 */
export function diffSiteContent(
  prev: SiteContentState,
  next: SiteContentState,
): AdminFieldDiff[] {
  const diffs: AdminFieldDiff[] = [];

  collectStringDiffs(
    diffs,
    'Hero Banner',
    {
      heroTitleLine1: prev.heroTitleLine1,
      heroTitleLine2: prev.heroTitleLine2,
      heroSubtitle: prev.heroSubtitle,
    },
    {
      heroTitleLine1: next.heroTitleLine1,
      heroTitleLine2: next.heroTitleLine2,
      heroSubtitle: next.heroSubtitle,
    },
    [
      ['heroTitleLine1', 'Hero Headline (Top Line)'],
      ['heroTitleLine2', 'Hero Headline (Gold Line)'],
      ['heroSubtitle', 'Hero Description'],
    ],
  );

  collectStringDiffs(
    diffs,
    'Contact Details',
    {
      phone: prev.phone,
      email: prev.email,
      hours: prev.hours,
      address: prev.address,
    },
    {
      phone: next.phone,
      email: next.email,
      hours: next.hours,
      address: next.address,
    },
    [
      ['phone', 'Phone Number'],
      ['email', 'Contact Email'],
      ['hours', 'Working Hours'],
      ['address', 'Office Address'],
    ],
  );

  collectStringDiffs(diffs, 'Brand & Legal', { ...prev.brand }, { ...next.brand }, [
    ['name', 'Brand Short Name'],
    ['tagline', 'Brand Tagline'],
    ['legalName', 'Legal Company Name'],
    ['footerDescription', 'Footer Description'],
  ]);

  collectStringDiffs(diffs, 'Home Copy', { ...prev.homeCopy }, { ...next.homeCopy }, [
    ['introEyebrow', 'Home Intro Eyebrow'],
    ['introHeading', 'Home Intro Heading'],
    ['introHighlightedHeading', 'Home Intro Gold Highlight'],
    ['introParagraph', 'Home Intro Paragraph'],
    ['servicesEyebrow', 'Home Services Eyebrow'],
    ['servicesTitle', 'Home Services Heading'],
    ['servicesHighlightedTitle', 'Home Services Gold Highlight'],
    ['servicesSubtitle', 'Home Services Subtitle'],
    ['whyEyebrow', 'Why Choose Us Eyebrow'],
    ['whyTitle', 'Why Choose Us Heading'],
    ['whySubtitle', 'Why Choose Us Subtitle'],
    ['ctaEyebrow', 'Home CTA Eyebrow'],
    ['ctaTitle', 'Home CTA Heading'],
    ['ctaSubtitle', 'Home CTA Description'],
  ]);

  collectStringDiffs(diffs, 'Page Headings', { ...prev.pagesCopy }, { ...next.pagesCopy }, [
    ['aboutTitle', 'About Hero Title'],
    ['aboutHighlightedTitle', 'About Hero Gold Highlight'],
    ['aboutSubtitle', 'About Hero Description'],
    ['servicesTitle', 'Services Hero Title Prefix'],
    ['servicesHighlightedTitle', 'Services Hero Gold Highlight'],
    ['servicesTitleSuffix', 'Services Hero Title Suffix'],
    ['servicesSubtitle', 'Services Hero Description'],
    ['productsTitle', 'Materials Hero Title Prefix'],
    ['productsHighlightedTitle', 'Materials Hero Gold Highlight'],
    ['productsTitleSuffix', 'Materials Hero Title Suffix'],
    ['productsSubtitle', 'Materials Hero Description'],
    ['coverageTitle', 'AMC Services Hero Title'],
    ['coverageHighlightedTitle', 'AMC Services Hero Gold Highlight'],
    ['coverageSubtitle', 'AMC Services Hero Description'],
    ['contactTitle', 'Contact Hero Title Prefix'],
    ['contactHighlightedTitle', 'Contact Hero Gold Highlight'],
    ['contactTitleSuffix', 'Contact Hero Title Suffix'],
    ['contactSubtitle', 'Contact Hero Description'],
  ]);

  if (prev.mdSection.name !== next.mdSection.name) {
    diffs.push({
      category: 'Leadership Section',
      label: 'MD Name',
      before: prev.mdSection.name,
      after: next.mdSection.name,
    });
  }
  if (prev.mdSection.role !== next.mdSection.role) {
    diffs.push({
      category: 'Leadership Section',
      label: 'MD Designation',
      before: prev.mdSection.role,
      after: next.mdSection.role,
    });
  }
  if (!jsonEqual(prev.mdSection.quoteParagraphs, next.mdSection.quoteParagraphs)) {
    diffs.push({
      category: 'Leadership Section',
      label: 'MD Leadership Quote',
      before: prev.mdSection.quoteParagraphs.join(' | '),
      after: next.mdSection.quoteParagraphs.join(' | '),
    });
  }

  // Dedicated Team Section
  if (prev.teamSection.eyebrow !== next.teamSection.eyebrow) {
    diffs.push({
      category: 'Dedicated Team',
      label: 'Team Eyebrow',
      before: prev.teamSection.eyebrow,
      after: next.teamSection.eyebrow,
    });
  }
  if (prev.teamSection.heading !== next.teamSection.heading) {
    diffs.push({
      category: 'Dedicated Team',
      label: 'Team Heading',
      before: prev.teamSection.heading,
      after: next.teamSection.heading,
    });
  }
  const teamCount = Math.max(prev.teamSection.members.length, next.teamSection.members.length);
  for (let i = 0; i < teamCount; i += 1) {
    const a = prev.teamSection.members[i];
    const b = next.teamSection.members[i];
    const memberTag = b?.name || a?.name || `Member #${i + 1}`;
    if (!a && b) {
      diffs.push({
        category: 'Dedicated Team',
        label: `Added Team Member (${b.name})`,
        before: 'Not present',
        after: `${b.name} — ${b.role}`,
      });
    } else if (a && !b) {
      diffs.push({
        category: 'Dedicated Team',
        label: `Removed Team Member (${a.name})`,
        before: `${a.name} — ${a.role}`,
        after: 'Removed',
      });
    } else if (a && b) {
      if (a.id !== b.id) {
        diffs.push({
          category: 'Dedicated Team',
          label: `Team Slot #${i + 1} Order`,
          before: `${a.name} (${a.role})`,
          after: `${b.name} (${b.role})`,
        });
      }
      if (a.name !== b.name) {
        diffs.push({
          category: 'Dedicated Team',
          label: `Team Member #${i + 1} Name`,
          before: a.name,
          after: b.name,
        });
      }
      if (a.role !== b.role) {
        diffs.push({
          category: 'Dedicated Team',
          label: `${memberTag} Role`,
          before: a.role,
          after: b.role,
        });
      }
      if ((a.phone ?? '') !== (b.phone ?? '')) {
        diffs.push({
          category: 'Dedicated Team',
          label: `${memberTag} WhatsApp / Phone`,
          before: a.phone || '(empty)',
          after: b.phone || '(empty)',
        });
      }
      if ((a.email ?? '') !== (b.email ?? '')) {
        diffs.push({
          category: 'Dedicated Team',
          label: `${memberTag} Email`,
          before: a.email || '(empty)',
          after: b.email || '(empty)',
        });
      }
      if ((a.bio ?? '') !== (b.bio ?? '')) {
        diffs.push({
          category: 'Dedicated Team',
          label: `${memberTag} Profile Summary`,
          before: a.bio || '(auto-generated)',
          after: b.bio || '(auto-generated)',
        });
      }
      if (!jsonEqual(a.keyPoints ?? [], b.keyPoints ?? [])) {
        diffs.push({
          category: 'Dedicated Team',
          label: `${memberTag} Key Points`,
          before: (a.keyPoints ?? []).join(' | ') || '(auto-generated)',
          after: (b.keyPoints ?? []).join(' | ') || '(auto-generated)',
        });
      }
      pushPhotoDiff(diffs, `Team Photo (${memberTag})`, a.photo, b.photo);
    }
  }

  // Photos
  pushPhotoDiff(diffs, 'Brand Logo Photo', prev.photos.brandLogo, next.photos.brandLogo);
  pushPhotoDiff(diffs, 'MD Portrait Photo', prev.photos.mdPortrait, next.photos.mdPortrait);
  pushPhotoDiff(
    diffs,
    'About Boardroom Photo',
    prev.photos.aboutBoardroom,
    next.photos.aboutBoardroom,
  );
  pushPhotoDiff(
    diffs,
    'AMC Services Campus Photo',
    prev.photos.coverageCampus,
    next.photos.coverageCampus,
  );

  const slideCount = Math.max(prev.photos.heroSlides.length, next.photos.heroSlides.length);
  for (let i = 0; i < slideCount; i += 1) {
    pushPhotoDiff(
      diffs,
      `Hero Carousel Slide #${i + 1}`,
      prev.photos.heroSlides[i],
      next.photos.heroSlides[i],
    );
  }

  for (const variant of ['about', 'services', 'products', 'contact'] as const) {
    const prevArr = prev.photos.heroPanelPhotos[variant] ?? [];
    const nextArr = next.photos.heroPanelPhotos[variant] ?? [];
    const count = Math.max(prevArr.length, nextArr.length);
    for (let i = 0; i < count; i += 1) {
      pushPhotoDiff(
        diffs,
        `${variant.toUpperCase()} 3D Panel Photo #${i + 1}`,
        prevArr[i],
        nextArr[i],
      );
    }
  }

  const galleryCount = Math.max(
    prev.photos.electricalGallery.length,
    next.photos.electricalGallery.length,
  );
  for (let i = 0; i < galleryCount; i += 1) {
    pushPhotoDiff(
      diffs,
      `Electrical Gallery Photo #${i + 1}`,
      prev.photos.electricalGallery[i],
      next.photos.electricalGallery[i],
    );
  }

  const serviceIds = new Set([
    ...Object.keys(prev.photos.services),
    ...Object.keys(next.photos.services),
  ]);
  for (const id of serviceIds) {
    const title =
      next.services.find((s) => s.id === id)?.title ??
      prev.services.find((s) => s.id === id)?.title ??
      id;
    pushPhotoDiff(
      diffs,
      `Service Photo: ${title}`,
      prev.photos.services[id],
      next.photos.services[id],
    );
  }

  const productIds = new Set([
    ...Object.keys(prev.photos.products),
    ...Object.keys(next.photos.products),
  ]);
  for (const id of productIds) {
    const title =
      next.products.find((p) => p.id === id)?.title ??
      prev.products.find((p) => p.id === id)?.title ??
      id;
    pushPhotoDiff(
      diffs,
      `Material Photo: ${title}`,
      prev.photos.products[id],
      next.photos.products[id],
    );
  }

  const showcaseIds = new Set([
    ...Object.keys(prev.photos.materialShowcases ?? {}),
    ...Object.keys(next.photos.materialShowcases ?? {}),
  ]);
  for (const id of showcaseIds) {
    const title =
      next.products.find((p) => p.id === id)?.title ??
      prev.products.find((p) => p.id === id)?.title ??
      id;
    pushPhotoDiff(
      diffs,
      `Material 3D Showcase Photo: ${title}`,
      prev.photos.materialShowcases?.[id],
      next.photos.materialShowcases?.[id],
    );
  }

  // Services items
  const prevServices = new Map(prev.services.map((s) => [s.id, s]));
  const nextServices = new Map(next.services.map((s) => [s.id, s]));
  for (const svc of next.services) {
    const oldSvc = prevServices.get(svc.id);
    if (!oldSvc) {
      diffs.push({
        category: 'Services',
        label: `Added Service: ${svc.title}`,
        before: '(none)',
        after: svc.shortDesc,
      });
    } else if (!jsonEqual(oldSvc, svc)) {
      if (oldSvc.title !== svc.title) {
        diffs.push({
          category: 'Services',
          label: `Service Title (${oldSvc.title})`,
          before: oldSvc.title,
          after: svc.title,
        });
      }
      if (oldSvc.categoryLabel !== svc.categoryLabel) {
        diffs.push({
          category: 'Services',
          label: `Service Category (${svc.title})`,
          before: oldSvc.categoryLabel,
          after: svc.categoryLabel,
        });
      }
      if (oldSvc.sla !== svc.sla) {
        diffs.push({
          category: 'Services',
          label: `Service Badge (${svc.title})`,
          before: oldSvc.sla,
          after: svc.sla,
        });
      }
      if (oldSvc.shortDesc !== svc.shortDesc) {
        diffs.push({
          category: 'Services',
          label: `Service Description (${svc.title})`,
          before: oldSvc.shortDesc,
          after: svc.shortDesc,
        });
      }
      if (!jsonEqual(oldSvc.deliverables, svc.deliverables)) {
        diffs.push({
          category: 'Services',
          label: `Service Deliverables (${svc.title})`,
          before: oldSvc.deliverables.join(' | '),
          after: svc.deliverables.join(' | '),
        });
      }
    }
  }
  for (const oldSvc of prev.services) {
    if (!nextServices.has(oldSvc.id)) {
      diffs.push({
        category: 'Services',
        label: `Removed Service: ${oldSvc.title}`,
        before: oldSvc.title,
        after: '(removed)',
      });
    }
  }

  // Products / Materials items
  const prevProducts = new Map(prev.products.map((p) => [p.id, p]));
  const nextProducts = new Map(next.products.map((p) => [p.id, p]));
  for (const cat of next.products) {
    const oldCat = prevProducts.get(cat.id);
    if (!oldCat) {
      diffs.push({
        category: 'Materials',
        label: `Added Material Category: ${cat.title}`,
        before: '(none)',
        after: cat.tagline,
      });
    } else if (!jsonEqual(oldCat, cat)) {
      if (oldCat.title !== cat.title) {
        diffs.push({
          category: 'Materials',
          label: `Material Title (${oldCat.title})`,
          before: oldCat.title,
          after: cat.title,
        });
      }
      if (oldCat.tagline !== cat.tagline) {
        diffs.push({
          category: 'Materials',
          label: `Material Tagline (${cat.title})`,
          before: oldCat.tagline,
          after: cat.tagline,
        });
      }
      if (!jsonEqual(oldCat.items, cat.items)) {
        diffs.push({
          category: 'Materials',
          label: `Material Items (${cat.title})`,
          before: oldCat.items.join(' | '),
          after: cat.items.join(' | '),
        });
      }
    }
  }
  for (const oldCat of prev.products) {
    if (!nextProducts.has(oldCat.id)) {
      diffs.push({
        category: 'Materials',
        label: `Removed Material Category: ${oldCat.title}`,
        before: oldCat.title,
        after: '(removed)',
      });
    }
  }

  // Stats
  for (let i = 0; i < Math.max(prev.stats.length, next.stats.length); i += 1) {
    const a = prev.stats[i];
    const b = next.stats[i];
    if (!jsonEqual(a, b)) {
      diffs.push({
        category: 'KPI Stats',
        label: `KPI Stat #${i + 1}`,
        before: a ? `${a.target}${a.suffix} ${a.label}` : '(none)',
        after: b ? `${b.target}${b.suffix} ${b.label}` : '(removed)',
      });
    }
  }

  // Why Choose Points
  if (!jsonEqual(prev.whyChoosePoints, next.whyChoosePoints)) {
    diffs.push({
      category: 'Home Copy',
      label: 'Why Choose Us Points',
      before: `${prev.whyChoosePoints.length} points`,
      after: `${next.whyChoosePoints.length} points updated`,
    });
  }

  // FAQs
  if (!jsonEqual(prev.faqs, next.faqs)) {
    diffs.push({
      category: 'Contact & FAQs',
      label: 'Frequently Asked Questions',
      before: `${prev.faqs.length} FAQs`,
      after: `${next.faqs.length} FAQs updated`,
    });
  }

  // Blog Copy & Articles
  if (!jsonEqual(prev.blogCopy, next.blogCopy)) {
    diffs.push({
      category: 'Blog Page',
      label: 'Blog Index Headings & Copy',
      before: prev.blogCopy.title,
      after: next.blogCopy.title,
    });
  }
  if (!jsonEqual(prev.blogArticles, next.blogArticles)) {
    diffs.push({
      category: 'Blog Page',
      label: 'Blog Articles',
      before: `${prev.blogArticles.length} articles`,
      after: `${next.blogArticles.length} articles updated`,
    });
  }

  // AMC Pillars
  if (!jsonEqual(prev.amcPillars, next.amcPillars)) {
    diffs.push({
      category: 'AMC Services',
      label: 'AMC Preventive Pillars',
      before: `${prev.amcPillars.length} pillars`,
      after: `${next.amcPillars.length} pillars updated`,
    });
  }

  return diffs;
}

export function getChangeCategories(diffs: AdminFieldDiff[]): string[] {
  return Array.from(new Set(diffs.map((d) => d.category)));
}

export function createHistoryEntry({
  prev,
  next,
  actor = 'admin',
  action,
  customSummary,
}: {
  prev: SiteContentState;
  next: SiteContentState;
  actor?: string;
  action: AdminHistoryEntry['action'];
  customSummary?: string;
}): AdminHistoryEntry {
  const diffs = diffSiteContent(prev, next);
  const changedFields = getChangeCategories(diffs);

  let summary = customSummary;
  if (!summary) {
    if (action === 'reset') {
      summary = 'Restored website content to default settings';
    } else if (action === 'import') {
      summary =
        changedFields.length > 0
          ? `Imported backup: ${changedFields.join(', ')}`
          : 'Imported backup JSON file';
    } else if (action === 'restore') {
      summary = 'Restored an earlier content version';
    } else if (diffs.length === 1) {
      summary = `Updated ${diffs[0].label}`;
    } else if (diffs.length > 1) {
      summary = `Updated ${diffs.length} items (${diffs
        .slice(0, 3)
        .map((d) => d.label)
        .join(', ')}${diffs.length > 3 ? ` +${diffs.length - 3} more` : ''})`;
    } else {
      summary = 'No content changes';
    }
  }

  return {
    id: `hist_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    actor: actor.trim() || 'admin',
    action,
    summary,
    changedFields,
    diffs,
    snapshot: next,
  };
}
