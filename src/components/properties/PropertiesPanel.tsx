import { useEditorStore } from '../../store/editorStore';
import { templateMap } from '../../templates';
import { useT } from '../../i18n';

export function PropertiesPanel() {
  const t = useT();
  const { items, selectedIds, updateItem, removeItem, duplicateItem } = useEditorStore();
  const selected = items.find(i => i.id === selectedIds[0]);

  if (!selected || selectedIds.length !== 1) {
    return (
      <div className="p-4 text-gray-500 text-sm">
        {selectedIds.length > 1
          ? `${selectedIds.length} ${t('properties.multiSelection')}`
          : t('properties.noSelection')}
      </div>
    );
  }

  const tmpl = templateMap.get(selected.type);

  return (
    <div className="p-3 text-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-300">
          {tmpl?.icon} {t(`components.${selected.type}`)}
        </h3>
        <div className="flex gap-1">
          <button onClick={() => duplicateItem(selected.id)} className="px-2 py-0.5 rounded hover:bg-gray-700 text-gray-400 text-xs">{t('common.duplicate')}</button>
          <button onClick={() => removeItem(selected.id)} className="px-2 py-0.5 rounded hover:bg-red-900/50 text-red-400 text-xs">{t('common.delete')}</button>
        </div>
      </div>

      <div className="space-y-3">
        <Section label={t('properties.position')}>
          <Row label="X" value={selected.x} onChange={v => updateItem(selected.id, { x: v })} />
          <Row label="Y" value={selected.y} onChange={v => updateItem(selected.id, { y: v })} />
        </Section>

        <Section label={t('properties.size')}>
          <Row label="W" value={selected.width} onChange={v => updateItem(selected.id, { width: v })} min={2} />
          <Row label="H" value={selected.height} onChange={v => updateItem(selected.id, { height: v })} min={1} />
        </Section>

        {tmpl?.propSchema.map(schema => (
          <Section key={schema.key} label={t(`props.${schema.key}`)}>
            <PropInput
              schema={schema}
              value={selected.props[schema.key]}
              onChange={(v) => updateItem(selected.id, {
                props: { ...selected.props, [schema.key]: v },
              })}
            />
          </Section>
        ))}
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Row({ label, value, onChange, min }: { label: string; value: number; onChange: (v: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-gray-500 w-4 text-xs">{label}</span>
      <input type="number" value={value} min={min} onChange={e => onChange(Math.max(min ?? -Infinity, parseInt(e.target.value) || 0))} className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 text-xs focus:outline-none focus:border-blue-500" />
    </div>
  );
}

function PropInput({ schema, value, onChange }: { schema: { key: string; type: string; options?: { label: string; value: any }[]; min?: number; max?: number }; value: any; onChange: (v: any) => void }) {
  const t = useT();

  switch (schema.type) {
    case 'string':
      return <input type="text" value={value ?? ''} onChange={e => onChange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 text-xs focus:outline-none focus:border-blue-500" />;
    case 'number':
      return <input type="number" value={value ?? 0} min={schema.min} max={schema.max} onChange={e => onChange(parseInt(e.target.value) || 0)} className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 text-xs focus:outline-none focus:border-blue-500" />;
    case 'boolean':
      return (
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={!!value} onChange={e => onChange(e.target.checked)} className="rounded" />
          <span className="text-gray-400 text-xs">{value ? t('common.yes') : t('common.no')}</span>
        </label>
      );
    case 'select':
      return (
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 text-xs focus:outline-none focus:border-blue-500">
          {schema.options?.map(opt => (
            <option key={opt.value} value={opt.value}>{t(`propOptions.${opt.value}`)}</option>
          ))}
        </select>
      );
    case 'array':
      return <textarea value={Array.isArray(value) ? value.join('\n') : ''} onChange={e => onChange(e.target.value.split('\n'))} rows={4} className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-gray-200 text-xs font-mono focus:outline-none focus:border-blue-500" />;
    default:
      return <span className="text-gray-600 text-xs">-</span>;
  }
}
