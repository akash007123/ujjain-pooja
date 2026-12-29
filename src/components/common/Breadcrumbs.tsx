import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  const baseText = light ? 'text-[#F3E4BE]/85' : 'text-[#665045]';
  const activeText = light ? 'text-white' : 'text-[#701F27]';
  const hoverText = light ? 'hover:text-white' : 'hover:text-[#E87516]';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs ${baseText}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />}
            {isLast || !item.to ? (
              <span className={`font-medium ${activeText}`} aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className={`transition-colors ${hoverText}`}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
