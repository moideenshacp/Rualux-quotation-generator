import type { BudgetData } from '../types/quotation';

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

function twoDigitsToWords(n: number): string {
  if (n === 0) return '';
  if (n < 20) return ONES[n];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return one > 0 ? `${TENS[ten]}-${ONES[one]}` : TENS[ten];
}

function threeDigitsToWords(n: number): string {
  if (n === 0) return '';
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundred > 0) parts.push(`${ONES[hundred]} Hundred`);
  if (rest > 0) {
    parts.push(`${hundred > 0 ? 'and ' : ''}${twoDigitsToWords(rest)}`);
  }
  return parts.join(' ');
}

/**
 * Converts a non-negative integer into Indian numbering words
 * e.g. 1755840 -> "(Rupees Seventeen Lakh Fifty-Five Thousand Eight Hundred and Forty Only.)"
 */
export function numberToIndianRupeesWords(value: number): string {
  const num = Math.round(Math.max(0, Number.isFinite(value) ? value : 0));
  if (num === 0) return '(Rupees Zero Only.)';

  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const remainder = num % 1000;

  const segments: string[] = [];
  if (crore > 0) segments.push(`${twoDigitsToWords(crore)} Crore`);
  if (lakh > 0) segments.push(`${twoDigitsToWords(lakh)} Lakh`);
  if (thousand > 0) segments.push(`${twoDigitsToWords(thousand)} Thousand`);

  if (remainder > 0) {
    if (segments.length > 0 && remainder < 100) {
      segments.push(`and ${twoDigitsToWords(remainder)}`);
    } else {
      segments.push(threeDigitsToWords(remainder));
    }
  }

  return `(Rupees ${segments.join(' ')} Only.)`;
}

export function formatCurrencyAmount(
  amount: number,
  options: Pick<BudgetData, 'currencyPrefix' | 'amountSuffix' | 'formatIndianCommas'>
): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  const numberStr = options.formatIndianCommas
    ? rounded.toLocaleString('en-IN')
    : String(rounded);
  return `${options.currencyPrefix} ${numberStr}${options.amountSuffix}`;
}

export interface CalculatedBudget {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
  words: string;
}

export function calculateBudget(budget: BudgetData): CalculatedBudget {
  const baseAmount = Math.max(0, Number.isFinite(budget.amount) ? budget.amount : 0);
  const gstRate = budget.gstEnabled ? Math.max(0, budget.gstRate) : 0;
  const gstAmount = Math.round((baseAmount * gstRate) / 100);
  const totalAmount = Math.round(baseAmount + gstAmount);
  const words = budget.wordsOverride.trim()
    ? budget.wordsOverride.trim()
    : numberToIndianRupeesWords(totalAmount);

  return {
    baseAmount,
    gstAmount,
    totalAmount,
    words,
  };
}

export function sanitizeFilename(input: string): string {
  return input
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'Quotation';
}
