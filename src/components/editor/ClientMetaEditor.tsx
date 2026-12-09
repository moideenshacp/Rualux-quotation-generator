import React from 'react';
import { RefreshCw, UserCheck } from 'lucide-react';
import type { ClientInfo, QuotationMeta } from '../../types/quotation';
import { InputField, TextAreaField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface ClientMetaEditorProps {
  client: ClientInfo;
  meta: QuotationMeta;
  onChangeClient: (client: ClientInfo) => void;
  onChangeMeta: (meta: QuotationMeta) => void;
  onSyncClientToText: () => void;
}

export const ClientMetaEditor: React.FC<ClientMetaEditorProps> = ({
  client,
  meta,
  onChangeClient,
  onChangeMeta,
  onSyncClientToText,
}) => {
  return (
    <SectionCard
      title="Client & Quotation Details"
      subtitle="Cover page recipient, quotation number, date, and title"
      icon={<UserCheck className="h-4 w-4" />}
      collapsible={false}
      actions={
        <button
          type="button"
          onClick={onSyncClientToText}
          title="Update client name, title, and location inside Cover Letter & Description"
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/30 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Sync to Letter & Overview
        </button>
      }
    >
      <InputField
        label="Quotation Title"
        value={meta.documentTitle}
        onChange={(e) => onChangeMeta({ ...meta, documentTitle: e.target.value })}
        placeholder="QUOTATION FOR INTERIOR DESIGN AND ASSOCIATED SERVICES"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Quotation Date"
          value={meta.quotationDate}
          onChange={(e) => onChangeMeta({ ...meta, quotationDate: e.target.value })}
          placeholder="15/01/2026"
        />
        <InputField
          label="Quotation Number (Qt No)"
          value={meta.quotationNumber}
          onChange={(e) => onChangeMeta({ ...meta, quotationNumber: e.target.value })}
          placeholder="RUALUX#20260001"
        />
      </div>

      <hr className="border-stone-200" />

      <div className="grid gap-3 sm:grid-cols-4">
        <InputField
          label="Salutation / Prefix"
          value={client.attentionPrefix}
          onChange={(e) => onChangeClient({ ...client, attentionPrefix: e.target.value })}
          placeholder="Mr. / Mrs. / Ms."
        />
        <InputField
          label="Client Name"
          className="sm:col-span-3"
          value={client.name}
          onChange={(e) => onChangeClient({ ...client, name: e.target.value })}
          placeholder="e.g. Rahul Menon"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Relation / Care Of"
          value={client.relationLine}
          onChange={(e) => onChangeClient({ ...client, relationLine: e.target.value })}
          placeholder="S/o Rajan Menon"
        />
        <InputField
          label="Client Phone"
          value={client.phone}
          onChange={(e) => onChangeClient({ ...client, phone: e.target.value })}
          placeholder="+91 98765 43210"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TextAreaField
          label="Client Address Lines (one per line)"
          rows={3}
          value={client.addressLines.join('\n')}
          onChange={(e) =>
            onChangeClient({
              ...client,
              addressLines: e.target.value.split('\n'),
            })
          }
          placeholder={'Green Valley Villa (H)\nSample Nagar, Kozhikode, 673001'}
        />
        <InputField
          label="Project Location (for Overview)"
          value={client.projectLocation}
          onChange={(e) => onChangeClient({ ...client, projectLocation: e.target.value })}
          placeholder="Kozhikode"
          hint="Used when syncing client details to the Description paragraph."
        />
      </div>
    </SectionCard>
  );
};
