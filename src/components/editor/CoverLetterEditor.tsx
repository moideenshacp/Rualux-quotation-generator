import React from 'react';
import { Mail } from 'lucide-react';
import type { CoverLetterData } from '../../types/quotation';
import { StringListEditor } from '../ui/EditableList';
import { InputField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface CoverLetterEditorProps {
  data: CoverLetterData;
  onChange: (data: CoverLetterData) => void;
}

export const CoverLetterEditor: React.FC<CoverLetterEditorProps> = ({ data, onChange }) => {
  return (
    <SectionCard
      title="Cover Letter"
      subtitle="Page 2 formal cover letter, subject, and closing"
      icon={<Mail className="h-4 w-4" />}
      collapsible={false}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Section Heading"
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
        <InputField
          label="Kind Attention Line"
          value={data.attentionLine}
          onChange={(e) => onChange({ ...data, attentionLine: e.target.value })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <InputField
          label="Salutation"
          value={data.salutation}
          onChange={(e) => onChange({ ...data, salutation: e.target.value })}
        />
        <InputField
          label="Subject (Sub:)"
          className="sm:col-span-2"
          value={data.subject}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
        />
      </div>

      <div>
        <div className="mb-1.5 text-xs font-semibold tracking-wide text-stone-700 uppercase">
          Letter Paragraphs
        </div>
        <StringListEditor
          items={data.paragraphs}
          onChange={(paragraphs) => onChange({ ...data, paragraphs })}
          addLabel="Add Paragraph"
          placeholder="Write cover letter paragraph..."
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <InputField
          label="Closing Line"
          value={data.closingLine}
          onChange={(e) => onChange({ ...data, closingLine: e.target.value })}
        />
        <InputField
          label="For Company Line"
          value={data.forCompanyLine}
          onChange={(e) => onChange({ ...data, forCompanyLine: e.target.value })}
        />
        <InputField
          label="Signatory Title"
          value={data.signatoryTitle}
          onChange={(e) => onChange({ ...data, signatoryTitle: e.target.value })}
        />
      </div>
    </SectionCard>
  );
};
