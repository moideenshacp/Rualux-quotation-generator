import React, { useRef, useState } from 'react';
import {
  Building2,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileJson,
  IndianRupee,
  Layers,
  Loader2,
  Mail,
  PenLine,
  RotateCcw,
  Upload,
  UserCheck,
} from 'lucide-react';
import { BrandingEditor } from './components/editor/BrandingEditor';
import { BudgetEditor } from './components/editor/BudgetEditor';
import { ClientMetaEditor } from './components/editor/ClientMetaEditor';
import { CoverLetterEditor } from './components/editor/CoverLetterEditor';
import { OverviewEditor } from './components/editor/OverviewEditor';
import { ProjectAreasEditor } from './components/editor/ProjectAreasEditor';
import { TermsEditor } from './components/editor/TermsEditor';
import { downloadQuotationPdf, openQuotationPdfInNewTab } from './components/pdf/generatePdf';
import { QuotationHtmlPreview } from './components/preview/QuotationHtmlPreview';
import { ConfirmModal } from './components/ui/ConfirmModal';
import { useQuotationState } from './hooks/useQuotationState';
import type { EditorSectionId, QuotationData } from './types/quotation';
import { calculateBudget, formatCurrencyAmount, sanitizeFilename } from './utils/currency';

interface NavTab {
  id: EditorSectionId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}

const NAV_TABS: NavTab[] = [
  {
    id: 'client',
    label: 'Client & Quote',
    shortLabel: 'Client',
    icon: <UserCheck className="h-4 w-4" />,
  },
  {
    id: 'cover',
    label: 'Cover Letter',
    shortLabel: 'Letter',
    icon: <Mail className="h-4 w-4" />,
  },
  {
    id: 'overview',
    label: 'Overview & Scope',
    shortLabel: 'Scope',
    icon: <ClipboardList className="h-4 w-4" />,
  },
  {
    id: 'projects',
    label: 'Project Areas',
    shortLabel: 'Areas',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: 'budget',
    label: 'Total Budget',
    shortLabel: 'Budget',
    icon: <IndianRupee className="h-4 w-4" />,
  },
  {
    id: 'terms',
    label: 'Terms & Sign',
    shortLabel: 'Terms',
    icon: <FileCheck2 className="h-4 w-4" />,
  },
  {
    id: 'branding',
    label: 'Branding',
    shortLabel: 'Brand',
    icon: <Building2 className="h-4 w-4" />,
  },
];

export function App() {
  const { data, setData, lastSavedAt, resetToTemplate, syncClientToText } = useQuotationState();
  const [activeTab, setActiveTab] = useState<EditorSectionId>('client');
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');
  const [isExporting, setIsExporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    try {
      await downloadQuotationPdf(data);
      showToast('PDF downloaded successfully.');
    } catch (err) {
      console.error(err);
      showToast('Failed to generate PDF. Please check fields and try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePreviewPdfTab = async () => {
    setIsExporting(true);
    try {
      await openQuotationPdfInNewTab(data);
    } catch (err) {
      console.error(err);
      showToast('Could not open PDF preview tab (check pop-up blocker).');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJson = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RUALUX-${sanitizeFilename(data.client.name || 'Draft')}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast('Project JSON exported.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as QuotationData;
        if (!parsed.client || !parsed.projectAreas || !parsed.budget) {
          showToast('Invalid quotation JSON file.');
          return;
        }
        setData(parsed);
        showToast('Quotation draft loaded from JSON.');
      } catch {
        showToast('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const calc = calculateBudget(data.budget);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-stone-100 text-stone-900">
      {/* Top Dark Brand Toolbar */}
      <header className="z-20 shrink-0 border-b border-stone-800 bg-stone-950 text-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 sm:px-5">
          <div className="flex items-center gap-3">
            <img
              src="/brand/rualux-logo-dark.jpg"
              alt="RUALUX Design and Build"
              className="h-9 w-auto rounded object-contain"
            />
            <div className="hidden border-l border-stone-700 pl-3 sm:block">
              <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                Quotation Studio
              </div>
              <div className="text-xs text-stone-400">
                {data.client.name || 'Untitled Client'} •{' '}
                {formatCurrencyAmount(calc.totalAmount, data.budget)}
                {lastSavedAt && (
                  <span className="ml-2 text-[11px] text-stone-500">
                    Saved {lastSavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import quotation JSON"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-2.5 py-1.5 text-xs font-medium text-stone-200 transition hover:bg-stone-800"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Import</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              title="Export quotation JSON backup"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-2.5 py-1.5 text-xs font-medium text-stone-200 transition hover:bg-stone-800"
            >
              <FileJson className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Save JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              title="Reset to default RUALUX template"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-2.5 py-1.5 text-xs font-medium text-stone-200 transition hover:bg-stone-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handlePreviewPdfTab}
              title="Open rendered PDF in new tab"
              className="hidden items-center gap-1.5 rounded-lg border border-amber-500/40 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-stone-800 disabled:opacity-50 sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              PDF Tab
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-500 disabled:opacity-60"
            >
              {isExporting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              {isExporting ? 'Generating...' : 'Download PDF'}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Pane Toggle */}
        <div className="flex border-t border-stone-800 bg-stone-900 lg:hidden">
          <button
            type="button"
            onClick={() => setMobilePane('editor')}
            className={`flex flex-1 items-center justify-center gap-1.5 py-2 text-xs font-semibold transition ${
              mobilePane === 'editor'
                ? 'border-b-2 border-amber-500 bg-stone-800/70 text-amber-400'
                : 'text-stone-400'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className={`flex flex-1 items-center justify-center gap-1.5 py-2 text-xs font-semibold transition ${
              mobilePane === 'preview'
                ? 'border-b-2 border-amber-500 bg-stone-800/70 text-amber-400'
                : 'text-stone-400'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Live A4 Preview
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left: Navigation + Editor Panel */}
        <div
          className={`flex min-h-0 w-full flex-col border-r border-stone-300 bg-stone-100 lg:w-[52%] xl:w-[50%] ${
            mobilePane === 'editor' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Section Tabs */}
          <nav
            aria-label="Quotation sections"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-stone-200 bg-white px-2.5 py-2"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-amber-800 text-white shadow-xs'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Editor Form */}
          <main className="flex-1 overflow-y-auto p-3 sm:p-5">
            <div className="mx-auto max-w-3xl space-y-4">
              {activeTab === 'client' && (
                <ClientMetaEditor
                  client={data.client}
                  meta={data.meta}
                  onChangeClient={(client) => setData((prev) => ({ ...prev, client }))}
                  onChangeMeta={(meta) => setData((prev) => ({ ...prev, meta }))}
                  onSyncClientToText={() => {
                    syncClientToText();
                    showToast('Client details synced to Cover Letter & Description.');
                  }}
                />
              )}

              {activeTab === 'cover' && (
                <CoverLetterEditor
                  data={data.coverLetter}
                  onChange={(coverLetter) => setData((prev) => ({ ...prev, coverLetter }))}
                />
              )}

              {activeTab === 'overview' && (
                <OverviewEditor
                  data={data.overview}
                  onChange={(overview) => setData((prev) => ({ ...prev, overview }))}
                />
              )}

              {activeTab === 'projects' && (
                <ProjectAreasEditor
                  sectionHeading={data.projectDetailHeading}
                  areas={data.projectAreas}
                  onChangeHeading={(projectDetailHeading) =>
                    setData((prev) => ({ ...prev, projectDetailHeading }))
                  }
                  onChangeAreas={(projectAreas) =>
                    setData((prev) => ({ ...prev, projectAreas }))
                  }
                />
              )}

              {activeTab === 'budget' && (
                <BudgetEditor
                  data={data.budget}
                  onChange={(budget) => setData((prev) => ({ ...prev, budget }))}
                />
              )}

              {activeTab === 'terms' && (
                <TermsEditor
                  data={data.terms}
                  onChange={(terms) => setData((prev) => ({ ...prev, terms }))}
                />
              )}

              {activeTab === 'branding' && (
                <BrandingEditor
                  data={data.company}
                  onChange={(company) => setData((prev) => ({ ...prev, company }))}
                />
              )}
            </div>
          </main>
        </div>

        {/* Right: Live A4 Preview */}
        <div
          className={`min-h-0 flex-1 flex-col ${
            mobilePane === 'preview' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <QuotationHtmlPreview data={data} />
        </div>
      </div>

      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed right-4 bottom-4 z-40 rounded-xl border border-stone-700 bg-stone-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          {statusMessage}
        </div>
      )}

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset Quotation to Default Template?"
        description="This will replace your current edits with the original RUALUX reference quotation template. Any unsaved changes will be lost unless you exported JSON."
        confirmLabel="Reset Template"
        onConfirm={() => {
          resetToTemplate();
          setConfirmResetOpen(false);
          showToast('Template restored to default.');
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}

export default App;
