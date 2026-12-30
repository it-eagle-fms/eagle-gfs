import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  gfsBgBoardroomWalnutImg,
  gfsBgDeskFlatlayImg,
  gfsBgGlassOperationsImg,
  gfsBgStudioWorkstationsImg,
} from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { Card, Container, Section } from '@/components/ui';
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  usePageSeo,
} from '@/hooks/usePageSeo';
import NotFoundPage from '@/pages/NotFoundPage';
import { getBlogPostRoute, ROUTES } from '@/routes/paths';
import { useSiteContent } from '@/store/siteContentContext';

export default function BlogPostPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { content } = useSiteContent();
  const article = content.blogArticles.find((item) => item.slug === slug);

  usePageSeo({
    title: article?.seoTitle ?? 'Article Not Found',
    description:
      article?.seoDescription ??
      'Facility care and commercial material supply articles by Eagle GFS.',
    canonicalPath: article ? getBlogPostRoute(article.slug) : ROUTES.BLOG,
    ogType: article ? 'article' : 'website',
    noIndex: !article,
    jsonLd: article
      ? [
          buildBlogPostingJsonLd({
            headline: article.title,
            description: article.seoDescription,
            path: getBlogPostRoute(article.slug),
            datePublished: article.publishedAt,
            keywords: article.keywords,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: ROUTES.HOME },
            { name: 'Blog', path: ROUTES.BLOG },
            { name: article.title, path: getBlogPostRoute(article.slug) },
          ]),
        ]
      : undefined,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const otherArticles = content.blogArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);
  const articleBackdropMap: Record<(typeof article)['category'], string> = {
    'Facility Care': gfsBgDeskFlatlayImg,
    'AMC Maintenance': gfsBgGlassOperationsImg,
    'Material Supply': gfsBgStudioWorkstationsImg,
    'Workplace Standards': gfsBgBoardroomWalnutImg,
  };
  const articleBackdropSrc = articleBackdropMap[article.category] ?? gfsBgDeskFlatlayImg;

  return (
    <div>
      {/* Article Header */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-white/55 py-10 text-[#182B49] md:py-14 dark:bg-[#0D1627]/60 dark:text-white">
        <CorporateSectionBackdrop
          imageSrc={articleBackdropSrc}
          tone="hero"
          priority
          dataPageBg="blog-post-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="about" tone="light" />
        <Container className="relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Blog', to: ROUTES.BLOG },
              { label: article.title },
            ]}
            className="mb-5"
          />

          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3.5 py-1 font-bold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime}
              </span>
              <time
                dateTime={article.publishedAt}
                className="text-slate-600 dark:text-slate-300"
              >
                Published {article.publishedAt}
              </time>
            </div>

            <h1 className="text-display text-[#182B49] dark:text-white">
              {article.title}
            </h1>

            <p className="text-body-lg mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              {article.intro}
            </p>
          </div>
        </Container>
      </section>

      {/* Structured Article Content */}
      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="space-y-8 lg:col-span-8">
            {article.sections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-[var(--radius-xl)] border border-[#D4AF37]/30 bg-[var(--bg-surface)] p-6 shadow-[var(--eg-shadow-card)] sm:p-7"
              >
                <h2 className="text-h3 font-bold text-[var(--text-heading)]">
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <h3 className="mt-1.5 text-sm font-bold text-[#8A6811] dark:text-[#F5E08E]">
                    {sec.subheading}
                  </h3>
                )}
                <div className="mt-4 space-y-3">
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-body leading-relaxed text-[var(--text-body)]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[var(--border-default)] pt-4">
                    {sec.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-small flex items-start gap-2.5 text-[var(--text-heading)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6811] dark:text-[#F5E08E]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#182B49] p-6 text-white">
              <div>
                <h2 className="text-h4 text-white">
                  Plan Facility Care or Material Supply With Eagle GFS
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Connect with our Wilson Garden, Bengaluru coordination desk for an itemized quotation.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={ROUTES.CONTACT}
                  className="eg-btn-gold inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] px-4 text-xs font-bold text-[#182B49]"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.BLOG}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Articles</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Sidebar: Internal Links & Related Guides */}
          <aside className="space-y-6 lg:col-span-4">
            <Card padding="lg" className="border-[#D4AF37]/40">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Related Eagle GFS Pages
              </h2>
              <ul className="mt-4 space-y-2.5">
                {article.relatedLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-default)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-heading)] transition-colors hover:border-[#D4AF37] hover:text-[#8A6811] dark:hover:text-[#F5E08E]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>

            <Card padding="lg" className="border-[#D4AF37]/30">
              <h2 className="text-h4 text-[var(--text-heading)]">
                More Facility Insights
              </h2>
              <ul className="mt-4 space-y-3">
                {otherArticles.map((other) => (
                  <li key={other.slug} className="border-b border-[var(--border-default)] pb-3 last:border-b-0 last:pb-0">
                    <Link
                      to={getBlogPostRoute(other.slug)}
                      className="block text-xs leading-snug font-bold text-[var(--text-heading)] hover:text-[#8A6811] dark:hover:text-[#F5E08E]"
                    >
                      {other.title}
                    </Link>
                    <span className="mt-1 block text-[11px] text-[var(--text-muted)]">
                      {other.category} &middot; {other.readingTime}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </Section>
    </div>
  );
}
