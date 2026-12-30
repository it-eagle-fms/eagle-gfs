import { Link } from 'react-router-dom';
import { ZapOff } from 'lucide-react';
import { gfsBgBoardroomWalnutImg } from '@/constants/pageBackgroundPhotos';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { Button, Card, Container } from '@/components/ui';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ROUTES } from '@/routes/paths';

export default function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Eagle GFS.',
    noIndex: true,
  });

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <CorporateSectionBackdrop
        imageSrc={gfsBgBoardroomWalnutImg}
        tone="muted"
        dataPageBg="not-found-bg"
      />
      <Container className="relative z-10">
        <Card className="mx-auto max-w-lg text-center">
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-full)] bg-[var(--bg-tint)] text-[var(--text-primary-link)]">
            <ZapOff className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="text-display text-[var(--text-heading)]">404</h1>
          <p className="text-body mt-3 text-[var(--text-muted)]">
            The page you are looking for could not be found.
          </p>
          <div className="mt-8">
            <Link to={ROUTES.HOME}>
              <Button>Back to Home</Button>
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  );
}
