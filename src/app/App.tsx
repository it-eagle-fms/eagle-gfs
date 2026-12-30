import { lazy, Suspense, useEffect, useState } from 'react';
import { Providers } from '@/app/Providers';
import { AppRouter } from '@/app/router';

const BrandLogoCursor = lazy(() =>
  import('@/components/common/BrandLogoCursor').then((m) => ({
    default: m.BrandLogoCursor,
  })),
);

export function App() {
  const [enableCursor, setEnableCursor] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }
    const timer = window.setTimeout(() => setEnableCursor(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Providers>
      {enableCursor && (
        <Suspense fallback={null}>
          <BrandLogoCursor />
        </Suspense>
      )}
      <AppRouter />
    </Providers>
  );
}
