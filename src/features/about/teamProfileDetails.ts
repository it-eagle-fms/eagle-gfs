import type { TeamMemberItem } from '@/store/siteContentContext';

export interface ResolvedTeamProfile {
  bio: string;
  keyPoints: string[];
  phone: string;
  email: string;
  whatsappUrl: string;
  gmailUrl: string;
}

export function buildTeamWhatsAppUrl(phone: string, memberName: string): string {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const text = `Hello ${memberName}, I saw your profile on the Eagle GFS website and would like to connect.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

export function buildTeamGmailUrl(email: string, memberName: string, role: string): string {
  const subject = `Enquiry for ${memberName} (${role}) — Eagle GFS`;
  const body = `Hello ${memberName},\n\nI would like to connect regarding Eagle GFS services / materials.\n`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface RoleTemplate {
  matches: (normalizedRole: string) => boolean;
  bio: string;
  keyPoints: readonly [string, string, string, string, string];
}

const ROLE_TEMPLATES: readonly RoleTemplate[] = [
  {
    matches: (r) => r.includes('general manager') || r === 'gm',
    bio: 'Leads end-to-end operational strategy, multi-site execution governance, and client SLA excellence across Eagle GFS facility management engagements. Committed to disciplined engineering standards, rapid escalation resolution, and seamless day-to-day coordination across corporate offices, hotels, and industrial sites in 20+ cities.',
    keyPoints: [
      'Multi-Site Facility Operations & P&L Governance',
      'Enterprise Client SLA Compliance & Quality Audits',
      'Cross-Functional Engineering & Technician Leadership',
      'Annual Maintenance Contract (AMC) Strategy & Scaling',
      'Rapid Executive Escalation Resolution Across 20+ Cities',
    ],
  },
  {
    matches: (r) => r.includes('internal audit') || r.includes('audit'),
    bio: 'Oversees financial controls, statutory compliance verification, and transparent audit-ready documentation across procurement and facility contracts. Ensures disciplined billing accuracy, thorough risk checks, and accountable governance across every vendor and client engagement.',
    keyPoints: [
      'Financial Controls & Statutory Compliance Verification',
      'Transparent GST Billing, Invoicing & Cost Audits',
      'Vendor Governance & Contract Accuracy Standards',
      'Preventive Risk Assessment & Process Discipline',
      'Audit-Ready Documentation for Corporate Clients',
    ],
  },
  {
    matches: (r) => r.includes('senior procurement') || r.includes('sr procurement'),
    bio: 'Manages technical RFQs, brand specification matching, and purchase order execution across electrical, plumbing, civil, and workplace supplies. Works closely with engineering and vendor teams to ensure genuine OEM materials and timely site readiness.',
    keyPoints: [
      'Technical RFQ Evaluation & Brand Specification Matching',
      'Purchase Order Lifecycle & Vendor SLA Follow-Up',
      'Consolidated Spares & Commercial Consumables Sourcing',
      'Multi-Brand Rate Benchmarking & Cost Optimization',
      'Urgent Breakdown Material Mobilization Support',
    ],
  },
  {
    matches: (r) => r.includes('procurement'),
    bio: 'Heads strategic sourcing across 80+ partner OEM brands, bulk commercial rate negotiation, and dependable material availability for corporate clients. Dedicated to zero-counterfeit quality verification and reliable supply continuity for multi-site operations.',
    keyPoints: [
      '80+ Partner OEM Brand & Authorized Channel Sourcing',
      'Competitive Bulk Commercial Pricing & Negotiations',
      'Quality-Verified Procurement & Batch Inspection',
      'Zero-Counterfeit Genuine Spares Assurance',
      'Pan-India Supplier Network & Lead-Time Control',
    ],
  },
  {
    matches: (r) =>
      r.includes('assistant supply') || r.includes('asst supply') || r.includes('assistant logistics'),
    bio: 'Supports daily dispatch coordination, warehouse stock verification, order tracking, and rapid last-mile fulfillment to corporate client sites. Keeps deliveries accurate and on schedule across hotels, commercial towers, and institutional facilities.',
    keyPoints: [
      'Daily Dispatch Coordination & Last-Mile Tracking',
      'Warehouse Inventory Audits & Stock Readiness',
      'Packing Accuracy & Site Delivery Verification',
      'Priority Replenishment for Corporate & Hotel Sites',
      'Real-Time Order Status Updates for Client Teams',
    ],
  },
  {
    matches: (r) => r.includes('supply chain') || r.includes('logistics'),
    bio: 'Directs inventory planning, consolidated bulk dispatches, and schedule-aligned logistics across Bengaluru and pan-India client branches. Ensures critical spares readiness and punctual multi-trade material delivery with zero operational downtime.',
    keyPoints: [
      'Consolidated Multi-Trade Dispatch & Route Planning',
      'Critical Spares Inventory & Stockout Prevention',
      'On-Time Scheduled Fulfillment Across Client Sites',
      'Warehouse Operations & Multi-City Fleet Coordination',
      'Cost-Efficient Bulk Packaging & Turnaround Control',
    ],
  },
  {
    matches: (r) =>
      r.includes('bdm') ||
      r.includes('crm') ||
      r.includes('business development') ||
      r.includes('client relationship'),
    bio: 'Drives enterprise client partnerships, tailored AMC and consolidated supply proposals, and proactive relationship care across corporate accounts. Focuses on complimentary site walkthroughs, responsive onboarding, and long-term client satisfaction.',
    keyPoints: [
      'Enterprise Client Acquisition & Strategic Partnerships',
      'Tailored AMC & Consolidated Supply Proposals',
      'Dedicated Account Care & Long-Term Client Retention',
      'Complimentary Site Walkthrough & Scope Advisory',
      'Seamless Onboarding Across Offices, Hotels & Plants',
    ],
  },
  {
    matches: (r) => r.includes('operations coordinator') || r.includes('coordinator'),
    bio: 'Coordinates technician schedules, preventive AMC calendars, and on-site execution workflows to keep client workplaces running smoothly.',
    keyPoints: [
      'Technician Deployment & Preventive Visit Scheduling',
      'Prompt Work-Order & Breakdown Follow-Up',
      'Standardized Handover & Site Safety Checklists',
      'Multi-Trade Coordination Across Client Shifts',
      'Post-Service Client Sign-Off & Quality Tracking',
    ],
  },
  {
    matches: (r) => r.includes('facility executive') || r.includes('facility'),
    bio: 'Supports on-ground building inspections, preventive upkeep routines, and multi-trade maintenance execution across active client campuses.',
    keyPoints: [
      'On-Site Inspections & Asset Condition Reporting',
      'Multi-Trade Preventive Maintenance Execution',
      'Responsive Escalation Handling & Client Support',
      'Electrical, Plumbing & Civil Upkeep Supervision',
      'Workplace Safety & Hygiene Compliance Checks',
    ],
  },
];

/**
 * Resolves tailored executive wording, up to 5 key profile highlights, and
 * direct WhatsApp & Gmail compose links for a team member, honoring Admin CMS
 * values or falling back cleanly when personal contact details are unset.
 */
export function resolveTeamMemberProfile(
  member: TeamMemberItem,
  fallbackContact?: { phone: string; email: string },
): ResolvedTeamProfile {
  const customBio = member.bio?.trim();
  const customPoints = (member.keyPoints ?? [])
    .map((pt) => pt.trim())
    .filter((pt) => pt.length > 0);

  const normalizedRole = (member.role || '').toLowerCase().trim();
  const matched = ROLE_TEMPLATES.find((tpl) => tpl.matches(normalizedRole));

  const fallbackName = member.name?.trim() || 'Team Member';
  const fallbackRole = member.role?.trim() || 'Facility Specialist';

  const defaultBio = matched
    ? matched.bio
    : `${fallbackName} brings dedicated domain expertise as ${fallbackRole}, upholding Eagle GFS standards of reliable execution and client care.`;

  const defaultPoints = matched
    ? [...matched.keyPoints]
    : [
        `Dedicated ${fallbackRole} Ownership & Execution`,
        'Consistent Quality, Safety & Timeline Standards',
        'Seamless Coordination Across Eagle GFS Teams',
        'Client-First Communication & SLA Accountability',
        'Multi-Site Operational Support Across India',
      ];

  const resolvedPhone = member.phone?.trim() || fallbackContact?.phone || '+91 95389 98799';
  const resolvedEmail = member.email?.trim() || fallbackContact?.email || 'lingam@eaglegroupsindia.com';

  return {
    bio: customBio || defaultBio,
    keyPoints: customPoints.length > 0 ? customPoints : defaultPoints,
    phone: resolvedPhone,
    email: resolvedEmail,
    whatsappUrl: buildTeamWhatsAppUrl(resolvedPhone, fallbackName),
    gmailUrl: buildTeamGmailUrl(resolvedEmail, fallbackName, fallbackRole),
  };
}
