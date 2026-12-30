import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gfsBgDeskFlatlayImg } from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { Card, Container, RevealBlock, Section } from '@/components/ui';
import { buildBreadcrumbJsonLd, usePageSeo } from '@/hooks/usePageSeo';
import { getBlogPostRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';

export default function BlogPage() {
  const { content } = useSiteContent();
  usePageSeo({
    title: 'Facility Care & Material Supply Insights Blog | Eagle GFS',
    description:
      'Practical articles by Eagle GFS covering commercial facility care, Annual Maintenance Contracts (AMC), workplace upkeep, and bulk material supply.',
    canonicalPath: ROUTES.BLOG,
    jsonLd: buildBreadcrumbJsonLd([
      { name: 'Home', path: ROUTES.HOME },
      { name: 'Blog', path: ROUTES.BLOG },
    ]),
  });

  return (
    <div>
      {/* Editorial Blog Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-10 text-[#182B49] md:py-14 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={gfsBgDeskFlatlayImg}
          tone="hero"
          priority
          dataPageBg="blog-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="about" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'Facility Insights Blog' }]} className="mb-5" />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 text-[13px] font-semibold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.blogCopy.badge}</span>
            </span>
            <h1 className="text-display mt-4 text-[#182B49] dark:text-white">
              {content.blogCopy.title}{' '}
              <span className="eg-gold-text-light dark:eg-gold-text">
                {content.blogCopy.highlightedTitle}
              </span>
            </h1>
            <p className="text-body-lg mt-4 text-slate-600 dark:text-slate-300">
              {content.blogCopy.subtitle}
            </p>
          </div>
        </Container>
      </section>

      {/* Articles Grid */}
      <Section
        eyebrow={content.blogCopy.sectionEyebrow}
        title={content.blogCopy.sectionTitle}
        subtitle={content.blogCopy.sectionSubtitle}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {content.blogArticles.map((article, idx) => (
            <RevealBlock key={article.slug} delay={idx * 0.05}>
              <Card
                padding="lg"
                className="flex h-full flex-col justify-between border-[#D4AF37]/35 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#FFF8E7] px-2.5 py-0.5 font-bold text-[#8A6811] ring-1 ring-[#D4AF37]/40 dark:bg-[#182B49] dark:text-[#F5E08E]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="text-h4 mt-4 font-bold text-[var(--text-heading)]">
                    <Link
                      to={getBlogPostRoute(article.slug)}
                      className="transition-colors hover:text-[#8A6811] dark:hover:text-[#F5E08E]"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-small mt-2.5 leading-relaxed text-[var(--text-body)]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-default)] pt-4">
                  <time
                    dateTime={article.publishedAt}
                    className="text-xs text-[var(--text-muted)]"
                  >
                    {article.publishedAt}
                  </time>
                  <Link
                    to={getBlogPostRoute(article.slug)}
                    className="eg-gold-underline inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6811] dark:text-[#F5E08E]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </RevealBlock>
          ))}
        </div>
      </Section>
    </div>
  );
}
