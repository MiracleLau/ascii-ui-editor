import { useEditorStore } from '../../store/editorStore';
import { templateMap } from '../../templates';
import { useT } from '../../i18n';

const CAT_KEYS = ['container', 'basic', 'input', 'data', 'navigation'] as const;

export function Palette() {
  const t = useT();
  const addItem = useEditorStore(s => s.addItem);

  return (
    <div className="p-2">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-2">{t('palette.title')}</h3>
      {CAT_KEYS.map(cat => {
        const items = Array.from(templateMap.values()).filter(tmpl => tmpl.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat} className="mb-3">
            <div className="text-xs text-gray-500 px-2 py-1">{t(`palette.${cat}`)}</div>
            <div className="grid grid-cols-2 gap-1">
              {items.map(tmpl => (
                <button
                  key={tmpl.type}
                  draggable
                  onDragStart={(e) => { e.dataTransfer.setData('text/plain', tmpl.type); }}
                  onClick={() => addItem(tmpl.type, 10, 10)}
                  className="flex flex-col items-center gap-0.5 px-2 py-2 rounded hover:bg-gray-800 text-gray-400 hover:text-gray-200 text-xs cursor-grab active:cursor-grabbing"
                >
                  <span className="text-base">{tmpl.icon}</span>
                  <span className="truncate w-full text-center">{t(`components.${tmpl.type}`)}</span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
