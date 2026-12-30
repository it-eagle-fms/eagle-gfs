import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  FileDown,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { BackToTopButton } from '@/components/common/BackToTopButton';
import { siteConfig } from '@/constants/siteConfig';
import { getProductRoute, getServiceRoute, ROUTES } from '@/routes/paths';
import { type SiteContentState, useSiteContent } from '@/store/siteContentContext';
import { downloadCompanyBrochure } from '@/utils/brochureGenerator';

interface AssistantReply {
  text: string;
  linkLabel?: string;
  linkTo?: string;
}

const QUICK_TOPICS = [
  '12 GFS Facility Services',
  'Materials Supply (11 Categories)',
  'Schedule Free Site Visit',
  'Safety & AMC Standards',
  'Working Hours & HQ Address',
];

function buildGroundedReply(userQuery: string, content: SiteContentState): AssistantReply {
  const q = userQuery.toLowerCase();
  const services = content.services;
  const products = content.products;

  if (q.includes('site visit') || q.includes('visit') || q.includes('quote') || q.includes('amc')) {
    return {
      text: 'Schedule a complimentary site inspection or request an itemized maintenance or material supply quotation from our Bengaluru desk.',
      linkLabel: 'Open Contact & Quote Form',
      linkTo: ROUTES.CONTACT,
    };
  }

  if (q.includes('safety') || q.includes('ppe') || q.includes('protocol')) {
    return {
      text: 'Our technical teams follow electrical isolation (LOTO), PPE gear protocols, off-hours shift execution, and approved commercial spares.',
      linkLabel: 'Explore Safety & Services',
      linkTo: `${ROUTES.SERVICES}#safety-standards`,
    };
  }

  const matchedService = services.find(
    (s) =>
      q.includes(s.title.toLowerCase()) ||
      q.includes(s.id.split('-')[0]) ||
      (q.includes('weld') && s.id === 'welding') ||
      (q.includes('paint') && s.id === 'painting') ||
      (q.includes('carpet') && s.id === 'carpet-chair-shampooing') ||
      (q.includes('sensor') && s.id === 'urinal-water-tap-sensor-amc'),
  );

  if (matchedService) {
    return {
      text: `${matchedService.title}: ${matchedService.shortDesc} (${matchedService.sla}).`,
      linkLabel: `Explore ${matchedService.title}`,
      linkTo: getServiceRoute(matchedService.id),
    };
  }

  const matchedMaterial = products.find(
    (m) => q.includes(m.title.toLowerCase()) || q.includes(m.id.split('-')[0]),
  );

  if (matchedMaterial) {
    return {
      text: `${matchedMaterial.title}: ${matchedMaterial.tagline}`,
      linkLabel: `View ${matchedMaterial.title}`,
      linkTo: getProductRoute(matchedMaterial.id),
    };
  }

  if (
    q.includes('hour') ||
    q.includes('time') ||
    q.includes('phone') ||
    q.includes('call') ||
    q.includes('address') ||
    q.includes('hq') ||
    q.includes('bengaluru')
  ) {
    return {
      text: `Reach ${siteConfig.groupName} at ${content.phone} (${content.hours}). HQ: ${content.address}.`,
      linkLabel: 'Go to Contact Us',
      linkTo: ROUTES.CONTACT,
    };
  }

  if (q.includes('material') || q.includes('supply') || q.includes('product')) {
    return {
      text: `We supply ${products.length} commercial material categories spanning 80+ partner brands including electricals, plumbing, housekeeping, stationery & tools.`,
      linkLabel: 'View Materials Supply',
      linkTo: ROUTES.PRODUCTS,
    };
  }

  if (q.includes('service') || q.includes('repair') || q.includes('maintenance')) {
    return {
      text: `We provide ${services.length} facility maintenance services covering electrical, plumbing, carpentry, painting, welding, fabrication, civil, glass, and cleaning.`,
      linkLabel: 'Explore Our Services',
      linkTo: ROUTES.SERVICES,
    };
  }

  return {
    text: `Thank you for your inquiry. Call ${content.phone}, chat on WhatsApp, email ${content.email}, or use our Contact Us form to request a free site visit.`,
    linkLabel: 'Open Contact Form',
    linkTo: ROUTES.CONTACT,
  };
}

export function SupportWidget() {
  const { content } = useSiteContent();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !scrollBodyRef.current) return;
    scrollBodyRef.current.scrollTop = scrollBodyRef.current.scrollHeight;
  }, [isOpen, sentMessages.length]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, trimmed]);
    setMessage('');
  };

  const latestChatText =
    sentMessages.length > 0
      ? `Hello ${siteConfig.groupName}, I was chatting with your website assistant regarding: ${sentMessages.join(' | ')}`
      : `Hello ${siteConfig.groupName}, I would like information on your facility services and material supply.`;
  const waDigits = content.phoneHref.replace(/\D/g, '') || '919538998799';
  const whatsappUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(latestChatText)}`;

  return (
    <div className="pointer-events-none fixed right-[max(0.75rem,var(--eg-safe-right))] bottom-[max(0.75rem,var(--eg-safe-bottom))] z-50 flex flex-col items-end gap-2 sm:right-[max(1rem,var(--eg-safe-right))] sm:bottom-[max(1rem,var(--eg-safe-bottom))]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            id="eagle-support-assistant-dialog"
            role="dialog"
            aria-label="Eagle GFS AI Enquiry Assistant"
            className="pointer-events-auto w-[min(360px,calc(100vw-1.5rem))] overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D4AF37]/30 bg-[#182B49] px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <span className="eg-btn-gold relative flex h-9 w-9 items-center justify-center rounded-full">
                  <Bot className="h-4.5 w-4.5 text-[#182B49]" aria-hidden="true" />
                  <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[#182B49] bg-emerald-400" />
                </span>
                <div>
                  <p className="text-small font-bold text-white">
                    {siteConfig.name} AI Enquiry Assistant
                  </p>
                  <p className="text-[11px] text-[#F5E08E]">
                    Instant guidance + WhatsApp handoff
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI enquiry assistant"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div
              ref={scrollBodyRef}
              className="max-h-[min(19rem,45dvh)] space-y-3 overflow-y-auto bg-[var(--bg-surface-muted)] p-4"
            >
              <div className="rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-body)] shadow-xs">
                Welcome to {siteConfig.name}! Ask about our 12 GFS services, 11 supply
                categories, free site visits, or chat directly on WhatsApp.
              </div>

              {/* Quick Topic Pills */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSentMessages((prev) => [...prev, topic])}
                    className="cursor-pointer rounded-full border border-[#D4AF37]/40 bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-heading)] transition-colors hover:border-[#B8860B] hover:bg-[#FFF8E7] hover:text-[#8A6811]"
                  >
                    {topic}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={downloadCompanyBrochure}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4AF37]/60 bg-[#FFF8E7] px-2.5 py-1 text-[11px] font-semibold text-[#8A6811] transition-colors hover:border-[#B8860B]"
                >
                  <FileDown className="h-3 w-3" aria-hidden="true" />
                  <span>Brochure</span>
                </button>
              </div>

              {sentMessages.map((msg, idx) => {
                const reply = buildGroundedReply(msg, content);
                return (
                  <div key={`${msg}-${idx}`} className="space-y-2">
                    <div className="ml-auto w-fit max-w-[85%] rounded-[var(--radius-md)] border border-[#D4AF37]/30 bg-[#182B49] px-3 py-2 text-xs font-medium text-white">
                      {msg}
                    </div>
                    <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--status-success-border)] bg-[var(--status-success-bg)] p-2.5 text-[11px] text-[var(--status-success-text)]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {reply.text}{' '}
                        {reply.linkTo && reply.linkLabel && (
                          <Link
                            to={reply.linkTo}
                            onClick={() => setIsOpen(false)}
                            className="font-semibold underline"
                          >
                            {reply.linkLabel}
                          </Link>
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp Quick Connect Bar */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-default)] bg-emerald-50/70 px-3.5 py-2 dark:bg-emerald-950/30">
              <span className="text-[11px] font-medium text-emerald-900 dark:text-emerald-200">
                Prefer direct WhatsApp support?
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
            </div>

            {/* Input Footer */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[var(--border-default)] bg-[var(--bg-surface)] p-3"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about services, materials, quotes..."
                aria-label="AI assistant enquiry input"
                className="h-9 min-w-0 flex-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface-muted)] px-3.5 text-xs text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message to AI assistant"
                className="eg-btn-gold inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <Send className="h-4 w-4 text-[#182B49]" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Bottom-Right Dock (Slim Footprint to Prevent Content Overlap) */}
      <div className="pointer-events-auto flex flex-col items-end gap-1.5">
        <BackToTopButton inline />
        <div className="flex items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-white/95 p-1 shadow-[0_8px_22px_rgba(24,43,73,0.16)] backdrop-blur-md dark:bg-[#111E33]/95">
          <a
            href={`tel:${content.phoneHref}`}
            aria-label={`Call ${content.phone}`}
            title={`Call ${content.phone}`}
            className="eg-btn-gold inline-flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-105"
          >
            <Phone className="h-3.5 w-3.5 text-[#182B49]" aria-hidden="true" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#16A34A] text-white transition-transform hover:scale-105 hover:bg-[#15803D]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="eagle-support-assistant-dialog"
            aria-label={isOpen ? 'Close Enquiry AI' : 'Toggle AI Enquiry Assistant'}
            className="relative inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[#182B49] px-2.5 text-xs font-semibold text-white transition-transform hover:scale-105 sm:px-3"
          >
            {isOpen ? (
              <X className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
            ) : (
              <Bot className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isOpen ? 'Close' : 'Enquiry AI'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
