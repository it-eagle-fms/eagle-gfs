import { type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { useDeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { SiteContentProvider } from '@/store/useSiteContent';
import { ThemeProvider } from '@/store/useTheme';

interface ProvidersProps {
  children: ReactNode;
}

function DeviceCapabilitySync() {
  useDeviceCapabilities();
  return null;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <DeviceCapabilitySync />
        <SiteContentProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <ScrollToTop />
              {children}
            </BrowserRouter>
          </MotionConfig>
        </SiteContentProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
