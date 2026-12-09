import React from 'react';
import { ClipboardList } from 'lucide-react';
import type { OverviewData } from '../../types/quotation';
import { RichBulletListEditor } from '../ui/EditableList';
import { InputField, TextAreaField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface OverviewEditorProps {
  data: OverviewData;
  onChange: (data: OverviewData) => void;
}

export const OverviewEditor: React.FC<OverviewEditorProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-4">
      <SectionCard
        title="Description"
        subtitle="Project proposal summary paragraph"
        icon={<ClipboardList className="h-4 w-4" />}
      >
        <InputField
          label="Heading"
          value={data.descriptionHeading}
          onChange={(e) => onChange({ ...data, descriptionHeading: e.target.value })}
        />
        <TextAreaField
          label="Proposal Description"
          rows={4}
          value={data.descriptionText}
          onChange={(e) => onChange({ ...data, descriptionText: e.target.value })}
        />
      </SectionCard>

      <SectionCard
        title="Scope of Work"
        subtitle="Editable bullet points with bold lead-in text"
        icon={<ClipboardList className="h-4 w-4" />}
      >
        <InputField
          label="Heading"
          value={data.scopeHeading}
          onChange={(e) => onChange({ ...data, scopeHeading: e.target.value })}
        />
        <TextAreaField
          label="Introductory Paragraph"
          rows={2}
          value={data.scopeIntro}
          onChange={(e) => onChange({ ...data, scopeIntro: e.target.value })}
        />
        <div>
          <div className="mb-1.5 text-xs font-semibold tracking-wide text-stone-700 uppercase">
            Scope Points
          </div>
          <RichBulletListEditor
            items={data.scopePoints}
            onChange={(scopePoints) => onChange({ ...data, scopePoints })}
            addLabel="Add Scope Point"
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Project Co-Ordination and Execution"
        subtitle="Design & execution process steps and schedule note"
        icon={<ClipboardList className="h-4 w-4" />}
      >
        <InputField
          label="Heading"
          value={data.executionHeading}
          onChange={(e) => onChange({ ...data, executionHeading: e.target.value })}
        />
        <TextAreaField
          label="Introductory Paragraph"
          rows={2}
          value={data.executionIntro}
          onChange={(e) => onChange({ ...data, executionIntro: e.target.value })}
        />
        <div>
          <div className="mb-1.5 text-xs font-semibold tracking-wide text-stone-700 uppercase">
            Process Points
          </div>
          <RichBulletListEditor
            items={data.executionPoints}
            onChange={(executionPoints) => onChange({ ...data, executionPoints })}
            addLabel="Add Process Point"
          />
        </div>
        <InputField
          label="Schedule Footnote"
          value={data.scheduleNote}
          onChange={(e) => onChange({ ...data, scheduleNote: e.target.value })}
        />
      </SectionCard>
    </div>
  );
};
