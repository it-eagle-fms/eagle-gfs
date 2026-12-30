import { FACILITY_SERVICES, PRODUCT_SUPPLY_CATEGORIES } from '@/constants/servicesData';
import { siteConfig } from '@/constants/siteConfig';

interface ModelContextToolSpec {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, { type: string; description: string }>;
  };
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextToolSpec) => void;
    provideContext?: (ctx: { tools: ModelContextToolSpec[] }) => void;
  };
}

let registered = false;

/**
 * Exposes read-only Eagle GFS directory and contact metadata via WebMCP
 * (`navigator.modelContext`) when supported by modern agentic browsers.
 */
export function registerWebMcpTools(): void {
  if (registered || typeof window === 'undefined') return;
  const nav = navigator as NavigatorWithModelContext;
  const mc = nav.modelContext;
  if (!mc) return;
  registered = true;

  const tools: ModelContextToolSpec[] = [
    {
      name: 'list_facility_services',
      description:
        'List all 12 in-house Eagle GFS facility management and maintenance service trades with SLA details and route paths.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional keyword filter such as electrical, plumbing, or sensor.',
          },
        },
      },
      execute: (args) => {
        const q = String(args?.query ?? '').trim().toLowerCase();
        return FACILITY_SERVICES.filter(
          (s) =>
            !q ||
            s.title.toLowerCase().includes(q) ||
            s.shortDesc.toLowerCase().includes(q),
        ).map((s) => ({
          id: s.id,
          title: s.title,
          summary: s.shortDesc,
          sla: s.sla,
          url: `/services/${s.id}`,
        }));
      },
    },
    {
      name: 'list_material_categories',
      description:
        'List all 11 Eagle GFS commercial material supply categories available for bulk B2B procurement.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional keyword filter such as lighting, pantry, or housekeeping.',
          },
        },
      },
      execute: (args) => {
        const q = String(args?.query ?? '').trim().toLowerCase();
        return PRODUCT_SUPPLY_CATEGORIES.filter(
          (p) =>
            !q ||
            p.title.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q),
        ).map((p) => ({
          id: p.id,
          title: p.title,
          tagline: p.tagline,
          url: `/products/${p.id}`,
        }));
      },
    },
    {
      name: 'get_company_contact_info',
      description:
        'Return official Eagle GFS contact details, Bengaluru HQ address, working hours, phone, and email.',
      inputSchema: { type: 'object', properties: {} },
      execute: () => ({
        company: siteConfig.groupName,
        phone: siteConfig.phone,
        email: siteConfig.email,
        address: siteConfig.address,
        hours: siteConfig.hours,
      }),
    },
  ];

  try {
    if (typeof mc.provideContext === 'function') {
      mc.provideContext({ tools });
    } else if (typeof mc.registerTool === 'function') {
      for (const tool of tools) {
        mc.registerTool(tool);
      }
    }
  } catch {
    // WebMCP is experimental; fail silently in unsupported/locked contexts
  }
}
