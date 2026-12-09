import React from 'react';
import { IndianRupee } from 'lucide-react';
import type { BudgetData } from '../../types/quotation';
import { calculateBudget, formatCurrencyAmount } from '../../utils/currency';
import { InputField, ToggleSwitch } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface BudgetEditorProps {
  data: BudgetData;
  onChange: (data: BudgetData) => void;
}

export const BudgetEditor: React.FC<BudgetEditorProps> = ({ data, onChange }) => {
  const calc = calculateBudget(data);

  const handleGstRateChange = (rawValue: string) => {
    const rate = Math.max(0, Number(rawValue) || 0);
    const prevAutoLabel = `GST -${data.gstRate} %`;
    const nextLabel =
      data.gstLabel === prevAutoLabel || data.gstLabel.startsWith('GST -')
        ? `GST -${rate} %`
        : data.gstLabel;
    onChange({ ...data, gstRate: rate, gstLabel: nextLabel });
  };

  return (
    <SectionCard
      title="Total Budget & GST"
      subtitle="Base quotation value, GST calculation, and automatic Rupees-in-words"
      icon={<IndianRupee className="h-4 w-4" />}
      collapsible={false}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          label="Budget Heading"
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
        <InputField
          label="Base Amount (Before GST)"
          type="number"
          min={0}
          step={100}
          value={data.amount}
          onChange={(e) => onChange({ ...data, amount: Math.max(0, Number(e.target.value) || 0) })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <ToggleSwitch
          label="Include GST"
          description="Automatically computes GST and Grand Total"
          checked={data.gstEnabled}
          onChange={(gstEnabled) => onChange({ ...data, gstEnabled })}
        />
        <ToggleSwitch
          label="Indian Comma Formatting"
          description="e.g. 14,88,000/- vs 1488000/-"
          checked={data.formatIndianCommas}
          onChange={(formatIndianCommas) => onChange({ ...data, formatIndianCommas })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {data.gstEnabled && (
          <InputField
            label="GST Rate (%)"
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={data.gstRate}
            onChange={(e) => handleGstRateChange(e.target.value)}
          />
        )}
        <div>
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-stone-700 uppercase">
            Currency Prefix
          </label>
          <select
            value={data.currencyPrefix}
            onChange={(e) =>
              onChange({ ...data, currencyPrefix: e.target.value as 'RS:' | '₹' })
            }
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 shadow-xs focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 focus:outline-none"
          >
            <option value="RS:">RS:</option>
            <option value="₹">₹</option>
          </select>
        </div>
        <InputField
          label="Amount Suffix"
          value={data.amountSuffix}
          onChange={(e) => onChange({ ...data, amountSuffix: e.target.value })}
          placeholder="/-"
        />
        <InputField
          label="Amount Row Label"
          value={data.amountLabel}
          onChange={(e) => onChange({ ...data, amountLabel: e.target.value })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {data.gstEnabled && (
          <InputField
            label="GST Row Label"
            value={data.gstLabel}
            onChange={(e) => onChange({ ...data, gstLabel: e.target.value })}
          />
        )}
        <InputField
          label="Total Row Label"
          value={data.totalLabel}
          onChange={(e) => onChange({ ...data, totalLabel: e.target.value })}
        />
      </div>

      <InputField
        label="Amount in Words Override (optional)"
        value={data.wordsOverride}
        onChange={(e) => onChange({ ...data, wordsOverride: e.target.value })}
        placeholder={calc.words}
        hint="Leave blank to auto-generate Indian Rupees in words from Total."
      />

      <div className="overflow-hidden rounded-lg border border-stone-300 bg-stone-50">
        <div className="border-b border-stone-200 bg-stone-100 px-3 py-2 text-xs font-semibold tracking-wide text-stone-600 uppercase">
          Calculated Summary Preview
        </div>
        <div className="divide-y divide-stone-200 text-sm">
          <div className="flex justify-between px-3 py-2">
            <span className="font-semibold text-stone-700">{data.amountLabel}</span>
            <span className="font-bold text-stone-900">
              {formatCurrencyAmount(calc.baseAmount, data)}
            </span>
          </div>
          {data.gstEnabled && (
            <div className="flex justify-between px-3 py-2">
              <span className="font-semibold text-stone-700">{data.gstLabel}</span>
              <span className="font-bold text-stone-900">
                {formatCurrencyAmount(calc.gstAmount, data)}
              </span>
            </div>
          )}
          <div className="flex justify-between bg-amber-50/70 px-3 py-2">
            <span className="font-bold text-stone-900">{data.totalLabel}</span>
            <span className="font-bold text-amber-950">
              {formatCurrencyAmount(calc.totalAmount, data)}
            </span>
          </div>
          <div className="px-3 py-2 text-xs font-semibold text-stone-700">{calc.words}</div>
        </div>
      </div>
    </SectionCard>
  );
};
