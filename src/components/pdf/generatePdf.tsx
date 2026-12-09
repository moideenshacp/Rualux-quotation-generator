import { pdf } from '@react-pdf/renderer';
import type { QuotationData } from '../../types/quotation';
import { sanitizeFilename } from '../../utils/currency';
import { QuotationPdfDocument } from './QuotationPdfDocument';

export async function generateQuotationPdfBlob(data: QuotationData): Promise<Blob> {
  const instance = pdf(<QuotationPdfDocument data={data} />);
  return await instance.toBlob();
}

export async function downloadQuotationPdf(data: QuotationData): Promise<void> {
  const blob = await generateQuotationPdfBlob(data);
  const url = URL.createObjectURL(blob);
  const clientPart = sanitizeFilename(data.client.name || 'Client');
  const qtPart = sanitizeFilename(data.meta.quotationNumber || 'Quotation');
  const filename = `RUALUX-${qtPart}-${clientPart}.pdf`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function openQuotationPdfInNewTab(data: QuotationData): Promise<void> {
  const blob = await generateQuotationPdfBlob(data);
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener,noreferrer');
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
