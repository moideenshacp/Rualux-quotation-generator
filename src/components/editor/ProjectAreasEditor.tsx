import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Layers,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AREA_PRESETS } from '../../data/defaultQuotation';
import type { ProjectArea } from '../../types/quotation';
import { StringListEditor } from '../ui/EditableList';
import { InputField } from '../ui/FormField';
import { SectionCard } from '../ui/SectionCard';

interface ProjectAreasEditorProps {
  sectionHeading: string;
  areas: ProjectArea[];
  onChangeHeading: (heading: string) => void;
  onChangeAreas: (areas: ProjectArea[]) => void;
}

export const ProjectAreasEditor: React.FC<ProjectAreasEditorProps> = ({
  sectionHeading,
  areas,
  onChangeHeading,
  onChangeAreas,
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (areas[0]) initial[areas[0].id] = true;
    return initial;
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    areas.forEach((a) => {
      next[a.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  const updateArea = (id: string, patch: Partial<ProjectArea>) => {
    onChangeAreas(areas.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const moveArea = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= areas.length) return;
    const next = [...areas];
    [next[index], next[target]] = [next[target], next[index]];
    onChangeAreas(next);
  };

  const duplicateArea = (index: number) => {
    const source = areas[index];
    const newId = `area-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const copy: ProjectArea = {
      id: newId,
      title: `${source.title} (COPY)`,
      enabled: source.enabled,
      points: [...source.points],
    };
    const next = [...areas];
    next.splice(index + 1, 0, copy);
    onChangeAreas(next);
    setExpandedIds((prev) => ({ ...prev, [newId]: true }));
  };

  const removeArea = (id: string) => {
    onChangeAreas(areas.filter((a) => a.id !== id));
  };

  const addBlankArea = () => {
    const newId = `area-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newArea: ProjectArea = {
      id: newId,
      title: 'NEW PROJECT AREA',
      enabled: true,
      points: [''],
    };
    onChangeAreas([...areas, newArea]);
    setExpandedIds((prev) => ({ ...prev, [newId]: true }));
  };

  const addPresetArea = (presetIndex: number) => {
    const preset = AREA_PRESETS[presetIndex];
    if (!preset) return;
    const newId = `area-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    onChangeAreas([
      ...areas,
      {
        id: newId,
        title: preset.title,
        enabled: true,
        points: [...preset.points],
      },
    ]);
    setExpandedIds((prev) => ({ ...prev, [newId]: true }));
  };

  const enabledCount = areas.filter((a) => a.enabled).length;

  return (
    <div className="space-y-4">
      <SectionCard
        title="Project in Detail — Headings & Points"
        subtitle={`${enabledCount} of ${areas.length} areas active in PDF`}
        icon={<Layers className="h-4 w-4" />}
        collapsible={false}
        actions={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100"
            >
              Collapse All
            </button>
          </div>
        }
      >
        <InputField
          label="Section Title"
          value={sectionHeading}
          onChange={(e) => onChangeHeading(e.target.value)}
        />

        <div className="rounded-lg border border-amber-200/80 bg-amber-50/50 p-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-900">
            <Sparkles className="h-3.5 w-3.5" />
            Quick Add Room / Area
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={addBlankArea}
              className="inline-flex items-center gap-1 rounded-md bg-amber-800 px-2.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-900"
            >
              <Plus className="h-3.5 w-3.5" />
              Custom Area
            </button>
            {AREA_PRESETS.map((preset, idx) => (
              <button
                key={preset.title}
                type="button"
                onClick={() => addPresetArea(idx)}
                className="inline-flex items-center gap-1 rounded-md border border-amber-700/30 bg-white px-2.5 py-1.5 text-xs font-medium text-amber-950 transition hover:border-amber-700 hover:bg-amber-50"
              >
                <Plus className="h-3 w-3" />
                {preset.title}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <div className="space-y-3">
        {areas.map((area, index) => {
          const isOpen = Boolean(expandedIds[area.id]);
          return (
            <div
              key={area.id}
              className={`overflow-hidden rounded-xl border bg-white shadow-xs transition ${
                area.enabled ? 'border-stone-200' : 'border-stone-200/70 opacity-65'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50/80 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => toggleExpand(area.id)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-200 text-xs font-bold text-stone-700">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-stone-900">
                      {area.title || 'Untitled Area'}
                    </div>
                    <div className="text-xs text-stone-500">
                      {area.points.length} {area.points.length === 1 ? 'point' : 'points'}
                      {!area.enabled && ' • Hidden from quotation'}
                    </div>
                  </div>
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    title={area.enabled ? 'Hide from PDF' : 'Include in PDF'}
                    onClick={() => updateArea(area.id, { enabled: !area.enabled })}
                    className={`rounded-md p-1.5 text-xs transition ${
                      area.enabled
                        ? 'text-emerald-700 hover:bg-emerald-50'
                        : 'text-stone-400 hover:bg-stone-200'
                    }`}
                  >
                    {area.enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    title="Duplicate area"
                    onClick={() => duplicateArea(index)}
                    className="rounded-md p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-800"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Move up"
                    disabled={index === 0}
                    onClick={() => moveArea(index, -1)}
                    className="rounded-md p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-800 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Move down"
                    disabled={index === areas.length - 1}
                    onClick={() => moveArea(index, 1)}
                    className="rounded-md p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-800 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Delete area"
                    onClick={() => removeArea(area.id)}
                    className="rounded-md p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-3 border-t border-stone-100 p-3.5">
                  <InputField
                    label="Area / Room Heading"
                    value={area.title}
                    onChange={(e) => updateArea(area.id, { title: e.target.value })}
                    placeholder="e.g. LIVING AREA"
                  />
                  <div>
                    <div className="mb-1.5 text-xs font-semibold tracking-wide text-stone-700 uppercase">
                      Specifications & Work Points
                    </div>
                    <StringListEditor
                      items={area.points}
                      onChange={(points) => updateArea(area.id, { points })}
                      addLabel="Add Work Point"
                      placeholder="Describe material, finish, or work item..."
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
