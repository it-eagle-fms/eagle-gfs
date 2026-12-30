import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Accessible horizontal breadcrumb navigation for subpages and individual service routes.
 */
export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
        <li>
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-[#8A6811] dark:hover:text-[#F5E08E]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#B8860B]/70" aria-hidden="true" />
            {item.to ? (
              <Link
                to={item.to}
                className="rounded-sm transition-colors hover:text-[#8A6811] dark:hover:text-[#F5E08E]"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="font-semibold text-[#182B49] dark:text-[#F5E08E]"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
