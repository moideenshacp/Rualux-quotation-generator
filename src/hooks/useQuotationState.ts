import { useCallback, useEffect, useState } from 'react';
import { createDefaultQuotation } from '../data/defaultQuotation';
import type { QuotationData } from '../types/quotation';

const STORAGE_KEY = 'rualux-quotation-draft-v1';

function loadInitialData(): QuotationData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultQuotation();
    const parsed = JSON.parse(raw) as Partial<QuotationData>;
    const fallback = createDefaultQuotation();
    return {
      ...fallback,
      ...parsed,
      company: { ...fallback.company, ...parsed.company },
      client: { ...fallback.client, ...parsed.client },
      meta: { ...fallback.meta, ...parsed.meta },
      coverLetter: { ...fallback.coverLetter, ...parsed.coverLetter },
      overview: { ...fallback.overview, ...parsed.overview },
      budget: { ...fallback.budget, ...parsed.budget },
      terms: { ...fallback.terms, ...parsed.terms },
      projectAreas: Array.isArray(parsed.projectAreas)
        ? parsed.projectAreas
        : fallback.projectAreas,
    };
  } catch {
    return createDefaultQuotation();
  }
}

export function useQuotationState() {
  const [data, setData] = useState<QuotationData>(loadInitialData);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setLastSavedAt(new Date());
      } catch {
        // Ignore storage quota errors
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [data]);

  const resetToTemplate = useCallback(() => {
    const fresh = createDefaultQuotation();
    setData(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const syncClientToText = useCallback(() => {
    setData((prev) => {
      const fullClient = `${prev.client.attentionPrefix ? `${prev.client.attentionPrefix} ` : ''}${prev.client.name}`.trim();
      const locationPart = prev.client.projectLocation.trim()
        ? ` in ${prev.client.projectLocation.trim()}`
        : '';

      return {
        ...prev,
        coverLetter: {
          ...prev.coverLetter,
          attentionLine: `Kind attention ${fullClient}`,
          subject: prev.meta.documentTitle,
          forCompanyLine: `For ${prev.company.legalName}`,
        },
        overview: {
          ...prev.overview,
          descriptionText: `${prev.company.legalName} is pleased to propose a bespoke interior design and execution plan for ${fullClient} residence${locationPart}. This proposal encompasses a comprehensive scope of work and a structured execution process, carefully curated to ensure a seamless and sophisticated transformation. The enclosed details outline the budgetary estimate and commercial terms, meticulously considered to align with the project's vision and requirements.`,
        },
      };
    });
  }, []);

  return {
    data,
    setData,
    lastSavedAt,
    resetToTemplate,
    syncClientToText,
  };
}
