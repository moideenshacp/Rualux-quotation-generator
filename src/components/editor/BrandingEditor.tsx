import React from 'react';
import { Building2 } from 'lucide-react';
import type { CompanyInfo } from '../../types/quotation';
import { InputField, TextAreaField, ToggleSwitch } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface BrandingEditorProps {
  data: CompanyInfo;
  onChange: (data: CompanyInfo) => void;
}

export const BrandingEditor: React.FC<BrandingEditorProps> = ({ data, onChange }) => {
  return (
    <SectionCard
      title="Company Branding & Stationery"
      subtitle="RUALUX contact numbers, office address, email, and watermark options"
      icon={<Building2 className="h-4 w-4" />}
      collapsible={false}
    >
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-stone-200 bg-stone-50 p-3">
        <img
          src="/brand/rualux-logo-light.jpg"
          alt="RUALUX Design and Build"
          className="h-14 w-auto rounded border border-stone-200 bg-white object-contain p-1.5"
        />
        <img
          src="/brand/rualux-logo-dark.jpg"
          alt="RUALUX Dark Brand"
          className="h-14 w-auto rounded border border-stone-700 bg-black object-contain p-1.5"
        />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-stone-800">Active Brand Stationery</div>
          <p className="text-xs text-stone-500">
            Includes the official RUALUX letterhead & centered monogram watermark on inner pages.
          </p>
        </div>
      </div>

      <ToggleSwitch
        label="Show Centered 'R' Watermark on Content Pages"
        description="Uses the official RUALUX letterhead background with subtle R monogram"
        checked={data.showWatermark}
        onChange={(showWatermark) => onChange({ ...data, showWatermark })}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Brand Name (Prepared By)"
          value={data.brandName}
          onChange={(e) => onChange({ ...data, brandName: e.target.value })}
        />
        <InputField
          label="Legal Entity Name"
          value={data.legalName}
          onChange={(e) => onChange({ ...data, legalName: e.target.value })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Header / Footer Phones"
          value={data.headerPhones}
          onChange={(e) => onChange({ ...data, headerPhones: e.target.value })}
        />
        <InputField
          label="Cover Page Phones (Prepared By)"
          value={data.bodyPhones}
          onChange={(e) => onChange({ ...data, bodyPhones: e.target.value })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Email Address"
          value={data.email}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
        />
        <InputField
          label="Cover Footer Tagline"
          value={data.footerTagline}
          onChange={(e) => onChange({ ...data, footerTagline: e.target.value })}
        />
      </div>

      <TextAreaField
        label="Office Address Lines (one per line)"
        rows={2}
        value={data.addressLines.join('\n')}
        onChange={(e) => onChange({ ...data, addressLines: e.target.value.split('\n') })}
      />
    </SectionCard>
  );
};
