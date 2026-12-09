import React from 'react';

export const GoldDots: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-[5px] ${className}`} aria-hidden="true">
    {[0, 1, 2, 3].map((dot) => (
      <span
        key={dot}
        className="inline-block h-[4.5px] w-[4.5px] rounded-full bg-[#C9A23F]"
      />
    ))}
  </span>
);

export const SectionChevronIcon: React.FC<{ className?: string }> = ({
  className = 'h-3 w-3 shrink-0 text-stone-900',
}) => (
  <svg viewBox="0 0 14 14" fill="currentColor" className={className} aria-hidden="true">
    <path d="M1 1.5L13 7L1 12.5L4.2 7L1 1.5Z" />
  </svg>
);
