export interface RichBulletItem {
  id: string;
  lead: string;
  body: string;
}

export interface ProjectArea {
  id: string;
  title: string;
  enabled: boolean;
  points: string[];
}

export interface TermClause {
  id: string;
  lead: string;
  body: string;
}

export interface CompanyInfo {
  brandName: string;
  legalName: string;
  signatoryName: string;
  addressLines: string[];
  headerPhones: string;
  bodyPhones: string;
  email: string;
  footerTagline: string;
  showWatermark: boolean;
}

export interface ClientInfo {
  attentionPrefix: string;
  name: string;
  relationLine: string;
  addressLines: string[];
  phone: string;
  projectLocation: string;
}

export interface QuotationMeta {
  documentTitle: string;
  quotationDate: string;
  quotationNumber: string;
}

export interface CoverLetterData {
  heading: string;
  attentionLine: string;
  salutation: string;
  subject: string;
  paragraphs: string[];
  closingLine: string;
  forCompanyLine: string;
  signatoryTitle: string;
}

export interface OverviewData {
  descriptionHeading: string;
  descriptionText: string;
  scopeHeading: string;
  scopeIntro: string;
  scopePoints: RichBulletItem[];
  executionHeading: string;
  executionIntro: string;
  executionPoints: RichBulletItem[];
  scheduleNote: string;
}

export interface BudgetData {
  heading: string;
  amount: number;
  gstEnabled: boolean;
  gstRate: number;
  currencyPrefix: 'RS:' | '₹';
  amountSuffix: string;
  formatIndianCommas: boolean;
  amountLabel: string;
  gstLabel: string;
  totalLabel: string;
  wordsOverride: string;
}

export interface TermsData {
  heading: string;
  intro: string;
  clauses: TermClause[];
  companySignatoryTop: string;
  companySignatoryBottom: string;
  clientSignatoryTop: string;
  clientSignatoryBottom: string;
  datePlaceLabel: string;
  datePlaceValue: string;
}

export interface QuotationData {
  company: CompanyInfo;
  client: ClientInfo;
  meta: QuotationMeta;
  coverLetter: CoverLetterData;
  overview: OverviewData;
  projectDetailHeading: string;
  projectAreas: ProjectArea[];
  budget: BudgetData;
  terms: TermsData;
}

export type EditorSectionId =
  | 'client'
  | 'cover'
  | 'overview'
  | 'projects'
  | 'budget'
  | 'terms'
  | 'branding';
