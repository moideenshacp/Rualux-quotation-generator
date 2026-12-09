import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectArea, QuotationData } from '../../types/quotation';
import { calculateBudget, formatCurrencyAmount } from '../../utils/currency';
import { GoldDots, SectionChevronIcon } from '../ui/RualuxIcons';
import { A4_PX_MIN_HEIGHT, A4_PX_WIDTH, A4PageShell } from './A4PageShell';

interface QuotationHtmlPreviewProps {
  data: QuotationData;
}

function estimateAreaLines(area: ProjectArea): number {
  const validPoints = area.points.filter((p) => p.trim() !== '');
  const pointLines = validPoints.reduce(
    (sum, pt) => sum + Math.max(1, Math.ceil(pt.length / 76)),
    0
  );
  return 3 + pointLines;
}

function paginateAreasForPreview(areas: ProjectArea[]): ProjectArea[][] {
  const MAX_LINES_FIRST_PAGE = 33;
  const MAX_LINES_NEXT_PAGE = 38;
  const pages: ProjectArea[][] = [];
  let current: ProjectArea[] = [];
  let usedLines = 0;

  for (const area of areas) {
    const cost = estimateAreaLines(area);
    const limit = pages.length === 0 ? MAX_LINES_FIRST_PAGE : MAX_LINES_NEXT_PAGE;
    if (current.length > 0 && usedLines + cost > limit) {
      pages.push(current);
      current = [area];
      usedLines = cost;
    } else {
      current.push(area);
      usedLines += cost;
    }
  }

  if (current.length > 0) {
    pages.push(current);
  }
  return pages;
}

export const QuotationHtmlPreview: React.FC<QuotationHtmlPreviewProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(640);
  const [zoomMode, setZoomMode] = useState<'fit' | 0.65 | 0.8 | 1>('fit');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = useMemo(() => {
    if (zoomMode !== 'fit') return zoomMode;
    const available = Math.max(260, containerWidth - 32);
    return Math.min(0.95, available / A4_PX_WIDTH);
  }, [containerWidth, zoomMode]);

  const { company, client, meta, coverLetter, overview, projectAreas, budget, terms } = data;
  const activeAreas = projectAreas.filter((a) => a.enabled);
  const areaPages = useMemo(() => paginateAreasForPreview(activeAreas), [activeAreas]);
  const calc = calculateBudget(budget);

  // Split terms reasonably if many clauses exist
  const termsFirstBatch = terms.clauses.slice(0, 8);
  const termsSecondBatch = terms.clauses.slice(8);
  const hasSecondTermsPage = termsSecondBatch.length > 0;

  // Total estimated preview pages: Cover (1) + Letter (1) + Overview (1) + areaPages + Budget/Terms (1 or 2)
  const totalPages = 3 + areaPages.length + (hasSecondTermsPage ? 2 : 1);

  const renderScaledPage = (key: string, node: React.ReactNode) => (
    <div
      key={key}
      className="mx-auto shrink-0"
      style={{
        width: Math.round(A4_PX_WIDTH * scale),
        minHeight: Math.round(A4_PX_MIN_HEIGHT * scale),
      }}
    >
      <div
        style={{
          width: A4_PX_WIDTH,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {node}
      </div>
    </div>
  );

  let currentPage = 0;
  const nextPageNum = () => {
    currentPage += 1;
    return currentPage;
  };

  const pages: React.ReactNode[] = [];

  // 1. Cover Page
  pages.push(
    renderScaledPage(
      'cover',
      <A4PageShell
        pageNumber={nextPageNum()}
        totalPages={totalPages}
        isCover
        company={company}
      >
        <div className="mb-12 flex items-center justify-between text-[12.5px] text-stone-600">
          <span>{company.headerPhones}</span>
          <GoldDots />
          <span>email : {company.email}</span>
        </div>

        <div className="mb-14 flex justify-center">
          <img
            src="/brand/rualux-logo-light.jpg"
            alt={company.brandName}
            className="h-[142px] w-auto object-contain"
          />
        </div>

        <h1 className="mb-2 text-[17px] tracking-wide text-stone-700">{meta.documentTitle}</h1>
        <div className="mb-12 h-[2.5px] w-full bg-stone-900" />

        <div className="mb-9 space-y-1 text-[14px] leading-snug text-stone-900">
          <div className="text-stone-700">Prepared To</div>
          <div className="pt-1 font-bold text-stone-950">{client.name}</div>
          {client.relationLine && <div>{client.relationLine}</div>}
          {client.addressLines
            .filter((l) => l.trim() !== '')
            .map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          {client.phone && <div className="pt-1.5">{client.phone}</div>}
        </div>

        <div className="mb-10 space-y-1 text-[14px] leading-snug text-stone-900">
          <div className="text-stone-700">Prepared By</div>
          <div className="pt-1 font-bold text-stone-950">{company.brandName}</div>
          {company.addressLines
            .filter((l) => l.trim() !== '')
            .map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          <div>{company.bodyPhones}</div>
        </div>

        <div className="mt-10 flex items-center justify-between text-[14px] text-stone-700">
          <span>Date : {meta.quotationDate}</span>
          <span>Qt No: {meta.quotationNumber}</span>
        </div>
      </A4PageShell>
    )
  );

  // 2. Cover Letter
  pages.push(
    renderScaledPage(
      'cover-letter',
      <A4PageShell pageNumber={nextPageNum()} totalPages={totalPages} company={company}>
        <h2 className="mb-10 text-center text-[18px] font-bold text-stone-950">
          {coverLetter.heading}
        </h2>
        <p className="mb-5 text-[14px] text-stone-900">{coverLetter.attentionLine}</p>
        <p className="mb-7 text-[14px] text-stone-900">{coverLetter.salutation}</p>
        <p className="mb-5 text-[14px] text-stone-950">
          Sub: <strong className="font-bold">{coverLetter.subject}</strong>
        </p>

        <div className="space-y-4 text-[14px] leading-[1.6] text-stone-900">
          {coverLetter.paragraphs
            .filter((p) => p.trim() !== '')
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>

        <div className="mt-9 space-y-3 text-[14px] text-stone-900">
          <p>{coverLetter.closingLine}</p>
          <p>{coverLetter.forCompanyLine}</p>
          <p className="pt-4">{coverLetter.signatoryTitle}</p>
        </div>
      </A4PageShell>
    )
  );

  // 3. Description, Scope & Execution
  pages.push(
    renderScaledPage(
      'overview',
      <A4PageShell pageNumber={nextPageNum()} totalPages={totalPages} company={company}>
        <h2 className="mb-2.5 text-[16.5px] font-bold text-stone-950">
          {overview.descriptionHeading}
        </h2>
        <p className="mb-6 text-[13.5px] leading-[1.55] text-stone-900">
          {overview.descriptionText}
        </p>

        <h3 className="mb-2 text-[15px] font-bold text-stone-950">{overview.scopeHeading}</h3>
        <p className="mb-3 text-[13.5px] leading-[1.5] text-stone-900">{overview.scopeIntro}</p>
        <ul className="mb-6 ml-5 list-disc space-y-1.5 text-[13.5px] leading-[1.45] text-stone-900">
          {overview.scopePoints.map((pt) => (
            <li key={pt.id}>
              {pt.lead && <strong className="font-bold">{pt.lead} </strong>}
              {pt.body}
            </li>
          ))}
        </ul>

        <h3 className="mb-2 text-[15px] font-bold text-stone-950">
          {overview.executionHeading}
        </h3>
        <p className="mb-3 text-[13.5px] leading-[1.5] text-stone-900">
          {overview.executionIntro}
        </p>
        <ul className="mb-5 ml-5 list-disc space-y-1.5 text-[13.5px] leading-[1.45] text-stone-900">
          {overview.executionPoints.map((pt) => (
            <li key={pt.id}>
              {pt.lead && <strong className="font-bold">{pt.lead} </strong>}
              {pt.body}
            </li>
          ))}
        </ul>

        {overview.scheduleNote && (
          <p className="text-[13.5px] text-stone-900">{overview.scheduleNote}</p>
        )}
      </A4PageShell>
    )
  );

  // 4+. Project in Detail
  areaPages.forEach((areasChunk, chunkIndex) => {
    pages.push(
      renderScaledPage(
        `areas-${chunkIndex}`,
        <A4PageShell pageNumber={nextPageNum()} totalPages={totalPages} company={company}>
          {chunkIndex === 0 && (
            <h2 className="mb-5 text-[17px] font-bold text-stone-950">
              {data.projectDetailHeading}
            </h2>
          )}
          <div className="space-y-5">
            {areasChunk.map((area) => (
              <div key={area.id}>
                <div className="mb-2.5 flex items-center gap-2.5">
                  <SectionChevronIcon className="h-3 w-3 shrink-0 text-stone-950" />
                  <h3 className="text-[14px] font-bold tracking-wide text-stone-950">
                    {area.title}
                  </h3>
                </div>
                <ul className="ml-6 list-disc space-y-1 text-[13.5px] leading-[1.45] text-stone-900">
                  {area.points
                    .filter((p) => p.trim() !== '')
                    .map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </A4PageShell>
      )
    );
  });

  // Budget & Terms (Page 1 of final)
  pages.push(
    renderScaledPage(
      'budget-terms-1',
      <A4PageShell pageNumber={nextPageNum()} totalPages={totalPages} company={company}>
        <div className="mb-2.5 flex items-center gap-2.5">
          <SectionChevronIcon className="h-3 w-3 shrink-0 text-stone-950" />
          <h2 className="text-[14.5px] font-bold text-stone-950">{budget.heading}</h2>
        </div>

        <table className="mb-7 w-full border-collapse border border-stone-700 text-[14.5px]">
          <tbody>
            <tr className="border-b border-stone-700">
              <td className="w-[32%] border-r border-stone-700 px-3 py-2.5 font-bold">
                {budget.amountLabel}
              </td>
              <td className="px-3 py-2.5 font-bold">
                {formatCurrencyAmount(calc.baseAmount, budget)}
              </td>
            </tr>
            {budget.gstEnabled && (
              <tr className="border-b border-stone-700">
                <td className="border-r border-stone-700 px-3 py-2.5 font-bold">
                  {budget.gstLabel}
                </td>
                <td className="px-3 py-2.5 font-bold">
                  {formatCurrencyAmount(calc.gstAmount, budget)}
                </td>
              </tr>
            )}
            <tr className="border-b border-stone-700">
              <td className="border-r border-stone-700 px-3 py-2.5 font-bold">
                {budget.totalLabel}
              </td>
              <td className="px-3 py-2.5 font-bold">
                {formatCurrencyAmount(calc.totalAmount, budget)}
              </td>
            </tr>
            <tr>
              <td colSpan={2} className="px-3 py-2.5 text-[13.5px] font-bold">
                {calc.words}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mb-2.5 flex items-center gap-2.5">
          <SectionChevronIcon className="h-3 w-3 shrink-0 text-stone-950" />
          <h2 className="text-[14.5px] font-bold text-stone-950">{terms.heading}</h2>
        </div>
        <p className="mb-4 text-[13.5px] leading-[1.5] text-stone-900">{terms.intro}</p>

        <ul className="ml-6 list-disc space-y-1.5 text-[13.5px] leading-[1.45] text-stone-900">
          {termsFirstBatch
            .filter((c) => c.lead.trim() !== '' || c.body.trim() !== '')
            .map((clause) => (
              <li key={clause.id}>
                {clause.lead && <strong className="font-bold">{clause.lead} </strong>}
                {clause.body}
              </li>
            ))}
        </ul>

        {!hasSecondTermsPage && (
          <div className="mt-14 flex items-start justify-between text-[13.5px] text-stone-600">
            <div>
              <div>{terms.companySignatoryTop}</div>
              <div>{terms.companySignatoryBottom}</div>
              <div className="mt-5 font-bold text-stone-900">
                {terms.datePlaceLabel}
                {terms.datePlaceValue ? ` ${terms.datePlaceValue}` : ''}
              </div>
            </div>
            <div className="text-right">
              <div>{terms.clientSignatoryTop}</div>
              <div>{terms.clientSignatoryBottom}</div>
            </div>
          </div>
        )}
      </A4PageShell>
    )
  );

  // Payment Terms & Signatories (Page 2 of final if > 8 clauses)
  if (hasSecondTermsPage) {
    pages.push(
      renderScaledPage(
        'budget-terms-2',
        <A4PageShell pageNumber={nextPageNum()} totalPages={totalPages} company={company}>
          <ul className="ml-6 list-disc space-y-1.5 text-[13.5px] leading-[1.5] text-stone-900">
            {termsSecondBatch
              .filter((c) => c.lead.trim() !== '' || c.body.trim() !== '')
              .map((clause) => (
                <li key={clause.id}>
                  {clause.lead && <strong className="font-bold">{clause.lead} </strong>}
                  {clause.body}
                </li>
              ))}
          </ul>

          <div className="mt-16 flex items-start justify-between text-[13.5px] text-stone-600">
            <div>
              <div>{terms.companySignatoryTop}</div>
              <div>{terms.companySignatoryBottom}</div>
              <div className="mt-5 font-bold text-stone-900">
                {terms.datePlaceLabel}
                {terms.datePlaceValue ? ` ${terms.datePlaceValue}` : ''}
              </div>
            </div>
            <div className="text-right">
              <div>{terms.clientSignatoryTop}</div>
              <div>{terms.clientSignatoryBottom}</div>
            </div>
          </div>
        </A4PageShell>
      )
    );
  }

  return (
    <div ref={containerRef} className="flex h-full flex-col bg-stone-200/80">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300 bg-white/90 px-3 py-2 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-stone-700">Live A4 Preview</span>
          <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
            ~{totalPages} pages
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoomMode('fit')}
            className={`rounded-md px-2 py-1 text-xs font-medium transition ${
              zoomMode === 'fit'
                ? 'bg-amber-800 text-white'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            Fit
          </button>
          {([0.65, 0.8, 1] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZoomMode(z)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                zoomMode === z ? 'bg-amber-800 text-white' : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {Math.round(z * 100)}%
            </button>
          ))}
          <span className="ml-1 hidden items-center gap-1 text-[11px] text-stone-400 sm:inline-flex">
            {scale < 0.85 ? <ZoomOut className="h-3 w-3" /> : <ZoomIn className="h-3 w-3" />}
            {Math.round(scale * 100)}%
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">{pages}</div>
    </div>
  );
};
