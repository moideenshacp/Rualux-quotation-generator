import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface SectionCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
  children: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  subtitle,
  icon,
  actions,
  defaultOpen = true,
  collapsible = true,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 bg-stone-50/70 px-4 py-3">
        <button
          type="button"
          onClick={() => collapsible && setOpen((prev) => !prev)}
          className={`flex min-w-0 flex-1 items-center gap-2.5 text-left ${
            collapsible ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {collapsible && (
            <span className="text-stone-400">
              {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </span>
          )}
          {icon && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-stone-900">{title}</h2>
            {subtitle && <p className="truncate text-xs text-stone-500">{subtitle}</p>}
          </div>
        </button>
        {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
      </div>
      {open && <div className="space-y-4 p-4">{children}</div>}
    </section>
  );
};
