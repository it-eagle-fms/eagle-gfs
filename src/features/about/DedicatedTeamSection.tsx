import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, MessageCircle, User } from 'lucide-react';
import { RevealBlock, StaggerGrid, StaggerItem } from '@/components/ui';
import { resolveTeamMemberProfile } from '@/features/about/teamProfileDetails';
import { type TeamMemberItem, useSiteContent } from '@/store/siteContentContext';
import { cn } from '@/utils/cn';

interface TeamMemberFlipCardProps {
  member: TeamMemberItem;
  fallbackContact: { phone: string; email: string };
  prefersReduced: boolean;
}

function TeamMemberFlipCard({
  member,
  fallbackContact,
  prefersReduced,
}: TeamMemberFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const profile = resolveTeamMemberProfile(member, fallbackContact);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${member.name} — ${member.role}. Hover or press to flip profile details`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onFocus={() => setIsFlipped(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFlipped(false);
        }
      }}
      onClick={() => setIsFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
      style={{ perspective: '1200px' }}
      className="group h-[480px] w-full cursor-pointer select-none focus:outline-none sm:h-[500px]"
    >
      <motion.div
        animate={prefersReduced ? { opacity: 1 } : { rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={prefersReduced ? undefined : { transformStyle: 'preserve-3d' }}
        className="relative h-full w-full rounded-[var(--radius-xl)] group-focus-visible:ring-2 group-focus-visible:ring-[#D4AF37]"
      >
        {/* Front Face: Champagne-Gold Studio Spotlight & Navy Executive Plate */}
        <article
          aria-hidden={isFlipped}
          style={
            prefersReduced
              ? isFlipped
                ? { display: 'none' }
                : undefined
              : { backfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }
          }
          className="absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-white text-center shadow-[0_18px_42px_rgba(17,30,51,0.12)] transition-all duration-300 group-hover:border-[#D4AF37] group-hover:shadow-[0_24px_56px_rgba(17,30,51,0.18)] dark:bg-[#0B1628]"
        >
          {/* Upper Studio Backdrop with Enlarged Animated Portrait */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#FFFFFF_0%,#FBF4E2_58%,#EFE0B8_100%)] px-6 py-5 dark:bg-[radial-gradient(circle_at_50%_45%,#223A61_0%,#152642_62%,#0D192E_100%)]">
            {/* Subtle Architectural Grid Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(184, 134, 11, 0.24) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
            {/* Ambient Soft Gold Halo Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#D4AF37]/22 blur-2xl transition-transform duration-500 group-hover:scale-110"
            />

            {/* Rotating Metallic-Gold Orbital Ring + Enlarged Filled Portrait */}
            <div className="relative flex items-center justify-center">
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 18, repeat: Infinity, ease: 'linear' }
                }
                className="absolute -inset-2.5 rounded-full opacity-85"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(212,175,55,0.95) 0deg, rgba(245,224,142,0.25) 95deg, rgba(24,43,73,0.45) 180deg, rgba(212,175,55,0.95) 280deg, rgba(245,224,142,0.3) 360deg)',
                  padding: '2.5px',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              <div
                className={cn(
                  'relative h-56 w-56 overflow-hidden rounded-full border-[3px] bg-white shadow-[0_18px_42px_rgba(17,30,51,0.24)] ring-4 ring-[#FFFDF7]/90 transition-transform duration-500 group-hover:scale-[1.04] sm:h-60 sm:w-60 dark:bg-[#111E33] dark:ring-[#182B49]',
                  member.photo
                    ? 'border-[#D4AF37]'
                    : 'border-dashed border-[#D4AF37]/80 bg-[#FFFDF7] dark:bg-[#111E33]',
                )}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    width={256}
                    height={256}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.09] object-cover object-top transition-transform duration-500 group-hover:scale-[1.15]"
                  />
                ) : (
                  <span className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-[#182B49]/75 dark:text-[#F5E08E]/80">
                    <User className="h-12 w-12" aria-hidden="true" />
                    <span className="text-[11px] font-bold tracking-wider uppercase">
                      Add Photo
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Lower Deep-Navy & Brushed-Gold Executive Nameplate */}
          <div className="relative shrink-0 bg-[linear-gradient(155deg,#182B49_0%,#0B1628_100%)] px-5 pt-4 pb-5 text-white">
            <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />
            <h3 className="font-[var(--font-heading)] text-[22px] leading-tight font-extrabold tracking-tight text-white sm:text-[24px]">
              {member.name}
            </h3>
            <p className="mt-1.5 text-[12.5px] font-extrabold tracking-[0.14em] text-[#F5E08E] sm:text-[13.5px]">
              {member.role}
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#D4AF37]/50 via-[#F5E08E] to-[#D4AF37]/50 transition-all duration-300 group-hover:w-24"
            />
          </div>
        </article>

        {/* Back Face: Midnight-Sapphire & Gold Executive Profile, 5 Key Points & Contact */}
        <article
          aria-hidden={!isFlipped}
          style={
            prefersReduced
              ? isFlipped
                ? undefined
                : { display: 'none' }
              : { backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }
          }
          className="absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border-2 border-[#D4AF37]/80 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.18),transparent_48%),linear-gradient(155deg,#162847_0%,#091324_100%)] p-4.5 text-left text-white shadow-[0_24px_52px_rgba(11,22,40,0.38)] sm:p-5"
        >
          <div className="eg-gold-bar absolute inset-x-0 top-0" aria-hidden="true" />

          <div className="min-h-0 flex-1 overflow-y-auto pr-0.5">
            {/* Mini Header */}
            <div className="flex items-center gap-3 border-b border-white/12 pb-2.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#D4AF37]/85 bg-white">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.09] object-cover object-top"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-[#111E33] text-[#F5E08E]">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[16px] font-extrabold text-white sm:text-[17px]">
                  {member.name} &middot; Profile
                </p>
                <p className="truncate text-[11px] font-bold tracking-[0.12em] text-[#F5E08E]">
                  {member.role}
                </p>
              </div>
            </div>

            {/* Executive Wording Only */}
            <motion.div
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: 1, y: 0 }
                  : isFlipped
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.45, y: 8 }
              }
              transition={{ duration: 0.34, delay: isFlipped && !prefersReduced ? 0.14 : 0 }}
              className="mt-4 rounded-[var(--radius-lg)] border border-white/12 bg-white/[0.045] p-4 sm:p-5"
            >
              <p className="text-[14px] leading-relaxed font-medium text-slate-100 sm:text-[15px]">
                {profile.bio}
              </p>
            </motion.div>
          </div>

          {/* Direct Clickable WhatsApp & Gmail Links */}
          <div className="mt-2.5 shrink-0 space-y-1.5 border-t border-white/12 pt-2.5">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2.5 rounded-lg border border-[#25D366]/40 bg-[#25D366]/12 px-3 py-1.5 text-[13px] font-bold text-white transition-colors hover:border-[#25D366] hover:bg-[#25D366]/22 sm:py-2"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate">{profile.phone}</span>
              <span className="ml-auto text-[10.5px] font-extrabold text-[#86EFAC] uppercase">
                WhatsApp
              </span>
            </a>

            <a
              href={profile.gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2.5 rounded-lg border border-[#D4AF37]/45 bg-white/[0.07] px-3 py-1.5 text-[13px] font-bold text-white transition-colors hover:border-[#F5E08E] hover:bg-white/[0.15] sm:py-2"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-[#111E33]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate">{profile.email}</span>
              <span className="ml-auto text-[10.5px] font-extrabold text-[#F5E08E] uppercase">
                Gmail
              </span>
            </a>
          </div>
        </article>
      </motion.div>
    </div>
  );
}

/**
 * Editable "Our Dedicated Team For Your Service" 3D flip card grid rendered
 * directly below the Managing Director section on the About page.
 */
export function DedicatedTeamSection() {
  const { content } = useSiteContent();
  const prefersReduced = Boolean(useReducedMotion());
  const { eyebrow, heading, members } = content.teamSection;

  if (!members || members.length === 0) {
    return null;
  }

  const desktopColsClass = members.length <= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <div id="dedicated-team" className="pt-2">
      <RevealBlock>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold tracking-[0.2em] text-[#B8860B] uppercase sm:text-[13px] dark:text-[#F5E08E]">
            {eyebrow}
          </p>
          <h2 className="text-h2 mt-2 text-[var(--text-heading)]">
            {heading}
          </h2>
        </div>
      </RevealBlock>

      <StaggerGrid className={cn('mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2', desktopColsClass)}>
        {members.map((member) => (
          <StaggerItem key={member.id}>
            <TeamMemberFlipCard
              member={member}
              fallbackContact={{ phone: content.phone, email: content.email }}
              prefersReduced={prefersReduced}
            />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  );
}
