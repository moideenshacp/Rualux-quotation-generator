import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { RichBulletItem } from '../../types/quotation';

interface StringListEditorProps {
  items: string[];
  onChange: (items: string[]) => void;
  addLabel?: string;
  placeholder?: string;
  multiline?: boolean;
  emptyText?: string;
}

export const StringListEditor: React.FC<StringListEditorProps> = ({
  items,
  onChange,
  addLabel = 'Add Point',
  placeholder = 'Enter bullet point...',
  multiline = true,
  emptyText = 'No items yet.',
}) => {
  const handleUpdate = (index: number, value: string) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, idx) => idx !== index));
  };

  const handleAdd = () => {
    onChange([...items, '']);
  };

  return (
    <div className="space-y-2">
      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-stone-300 px-3 py-4 text-center text-xs text-stone-500">
          {emptyText}
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="group flex items-start gap-2 rounded-lg border border-stone-200 bg-stone-50/50 p-2 transition focus-within:border-amber-600/50 focus-within:bg-white"
            >
              <span className="mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-stone-200 text-[11px] font-semibold text-stone-700">
                {idx + 1}
              </span>
              {multiline ? (
                <textarea
                  rows={2}
                  value={item}
                  onChange={(e) => handleUpdate(idx, e.target.value)}
                  placeholder={placeholder}
                  className="min-h-[42px] flex-1 resize-y rounded-md border border-transparent bg-transparent px-2 py-1 text-sm text-stone-900 focus:border-stone-200 focus:bg-white focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleUpdate(idx, e.target.value)}
                  placeholder={placeholder}
                  className="flex-1 rounded-md border border-transparent bg-transparent px-2 py-1 text-sm text-stone-900 focus:border-stone-200 focus:bg-white focus:outline-none"
                />
              )}
              <div className="flex shrink-0 items-center gap-0.5 pt-1">
                <button
                  type="button"
                  title="Move up"
                  disabled={idx === 0}
                  onClick={() => handleMove(idx, -1)}
                  className="rounded p-1 text-stone-400 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  title="Move down"
                  disabled={idx === items.length - 1}
                  onClick={() => handleMove(idx, 1)}
                  className="rounded p-1 text-stone-400 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  title="Remove"
                  onClick={() => handleRemove(idx)}
                  className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-amber-700/40 bg-amber-50/50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:border-amber-700 hover:bg-amber-50"
      >
        <Plus className="h-3.5 w-3.5" />
        {addLabel}
      </button>
    </div>
  );
};

interface RichBulletListEditorProps {
  items: RichBulletItem[];
  onChange: (items: RichBulletItem[]) => void;
  addLabel?: string;
  leadPlaceholder?: string;
  bodyPlaceholder?: string;
}

export const RichBulletListEditor: React.FC<RichBulletListEditorProps> = ({
  items,
  onChange,
  addLabel = 'Add Point',
  leadPlaceholder = 'Bold lead-in (optional)',
  bodyPlaceholder = 'Description text...',
}) => {
  const handleUpdate = (id: string, field: 'lead' | 'body', value: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const handleRemove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const handleAdd = () => {
    onChange([
      ...items,
      {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        lead: '',
        body: '',
      },
    ]);
  };

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-lg border border-stone-200 bg-stone-50/50 p-2.5 transition focus-within:border-amber-600/50 focus-within:bg-white"
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
              Point {idx + 1}
            </span>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                title="Move up"
                disabled={idx === 0}
                onClick={() => handleMove(idx, -1)}
                className="rounded p-1 text-stone-400 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Move down"
                disabled={idx === items.length - 1}
                onClick={() => handleMove(idx, 1)}
                className="rounded p-1 text-stone-400 hover:bg-stone-200 hover:text-stone-700 disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Remove"
                onClick={() => handleRemove(item.id)}
                className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <input
              type="text"
              value={item.lead}
              onChange={(e) => handleUpdate(item.id, 'lead', e.target.value)}
              placeholder={leadPlaceholder}
              className="rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none sm:col-span-1"
            />
            <textarea
              rows={2}
              value={item.body}
              onChange={(e) => handleUpdate(item.id, 'body', e.target.value)}
              placeholder={bodyPlaceholder}
              className="rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-amber-600 focus:outline-none sm:col-span-2"
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-amber-700/40 bg-amber-50/50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition hover:border-amber-700 hover:bg-amber-50"
      >
        <Plus className="h-3.5 w-3.5" />
        {addLabel}
      </button>
    </div>
  );
};
