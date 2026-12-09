import React from 'react';
import { FileCheck2 } from 'lucide-react';
import type { TermsData } from '../../types/quotation';
import { RichBulletListEditor } from '../ui/EditableList';
import { InputField, TextAreaField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface TermsEditorProps {
  data: TermsData;
  onChange: (data: TermsData) => void;
}

export const TermsEditor: React.FC<TermsEditorProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-4">
      <SectionCard
        title="Terms & Conditions"
        subtitle="Editable commercial terms, validity, and payment milestones"
        icon={<FileCheck2 className="h-4 w-4" />}
        collapsible={false}
      >
        <InputField
          label="Section Heading"
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
        <TextAreaField
          label="Introductory Paragraph"
          rows={3}
          value={data.intro}
          onChange={(e) => onChange({ ...data, intro: e.target.value })}
        />

        <div>
          <div className="mb-1.5 text-xs font-semibold tracking-wide text-stone-700 uppercase">
            Terms & Payment Clauses
          </div>
          <RichBulletListEditor
            items={data.clauses}
            onChange={(clauses) => onChange({ ...data, clauses })}
            addLabel="Add Term / Payment Point"
            leadPlaceholder="Bold prefix (e.g. Timeline & Price Revision:)"
            bodyPlaceholder="Clause text..."
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Signatories & Date/Place"
        subtitle="Final page signature blocks"
        icon={<FileCheck2 className="h-4 w-4" />}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <InputField
            label="Company Signatory Line 1"
            value={data.companySignatoryTop}
            onChange={(e) => onChange({ ...data, companySignatoryTop: e.target.value })}
          />
          <InputField
            label="Company Signatory Line 2"
            value={data.companySignatoryBottom}
            onChange={(e) => onChange({ ...data, companySignatoryBottom: e.target.value })}
          />
          <InputField
            label="Client Signatory Line 1"
            value={data.clientSignatoryTop}
            onChange={(e) => onChange({ ...data, clientSignatoryTop: e.target.value })}
          />
          <InputField
            label="Client Signatory Line 2"
            value={data.clientSignatoryBottom}
            onChange={(e) => onChange({ ...data, clientSignatoryBottom: e.target.value })}
          />
          <InputField
            label="Date & Place Label"
            value={data.datePlaceLabel}
            onChange={(e) => onChange({ ...data, datePlaceLabel: e.target.value })}
          />
          <InputField
            label="Date & Place Value (optional)"
            value={data.datePlaceValue}
            onChange={(e) => onChange({ ...data, datePlaceValue: e.target.value })}
            placeholder="Leave blank to keep fillable on print"
          />
        </div>
      </SectionCard>
    </div>
  );
};
