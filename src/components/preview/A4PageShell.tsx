import React from 'react';
import type { CompanyInfo } from '../../types/quotation';
import { GoldDots } from '../ui/RualuxIcons';

export const A4_PX_WIDTH = 794;
export const A4_PX_MIN_HEIGHT = 1123;

interface A4PageShellProps {
  pageNumber: number;
  totalPages: number;
  isCover?: boolean;
  company: CompanyInfo;
  children: React.ReactNode;
}

export const A4PageShell: React.FC<A4PageShellProps> = ({
  pageNumber,
  totalPages,
  isCover = false,
  company,
  children,
}) => {
  if (isCover) {
    return (
      <div
        className="relative flex flex-col bg-white text-stone-900 shadow-lg ring-1 ring-stone-300/80"
        style={{
          width: A4_PX_WIDTH,
          minHeight: A4_PX_MIN_HEIGHT,
          padding: '68px 82px 92px 82px',
          fontFamily: "'Lato', system-ui, sans-serif",
        }}
      >
        <div className="flex-1">{children}</div>
        <div className="mt-8 flex items-center justify-between">
          <GoldDots />
          <span className="text-[11px] text-stone-500">{company.footerTagline}</span>
        </div>
        <div className="mt-5 text-center text-[13px] text-stone-800">
          Page <strong className="font-bold">{pageNumber}</strong> of{' '}
          <strong className="font-bold">{totalPages}</strong>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex flex-col overflow-hidden bg-white text-stone-900 shadow-lg ring-1 ring-stone-300/80"
      style={{
        width: A4_PX_WIDTH,
        minHeight: A4_PX_MIN_HEIGHT,
        padding: '198px 82px 115px 82px',
        fontFamily: "'Lato', system-ui, sans-serif",
      }}
    >
      {company.showWatermark ? (
        <img
          src="/brand/rualux-letterhead-bg.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
        />
      ) : (
        <img
          src="/brand/rualux-logo-light.jpg"
          alt={company.brandName}
          className="pointer-events-none absolute top-11 left-[74px] h-[74px] w-auto object-contain select-none"
        />
      )}

      <div className="relative z-10 flex-1">{children}</div>

      <div className="pointer-events-none absolute right-[82px] bottom-8 left-[82px] z-10">
        <div className="mb-3 flex items-center justify-between">
          <GoldDots />
          <span className="text-[11px] text-stone-500">
            {company.headerPhones} | Email : {company.email}
          </span>
        </div>
        <div className="text-center text-[13px] text-stone-800">
          Page <strong className="font-bold">{pageNumber}</strong> of{' '}
          <strong className="font-bold">{totalPages}</strong>
        </div>
      </div>
    </div>
  );
};
