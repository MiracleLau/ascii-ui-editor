import { useEditorStore } from '../../store/editorStore';
import { templateMap } from '../../templates';
import { useT } from '../../i18n';

export function LayerPanel() {
  const t = useT();
  const { items, selectedIds, selectItem, moveUp, moveDown, bringToFront, sendToBack } = useEditorStore();
  const sorted = [...items].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <div className="p-2">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-2">{t('layers.title')}</h3>
      <div className="space-y-0.5">
        {sorted.map(item => {
          const tmpl = templateMap.get(item.type);
          return (
            <div
              key={item.id}
              onClick={() => selectItem(item.id, false)}
              className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-xs ${
                selectedIds.includes(item.id) ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <span className="text-base flex-shrink-0">{tmpl?.icon || '?'}</span>
              <span className="truncate flex-1">{t(`components.${item.type}`)}</span>
              <span className="text-gray-600 text-[10px]">z:{item.zIndex}</span>
            </div>
          );
        })}
        {items.length === 0 && <div className="text-gray-600 text-xs px-2 py-4 text-center">{t('layers.empty')}</div>}
      </div>
      {selectedIds.length > 0 && (
        <div className="flex gap-1 mt-2 px-2">
          <button onClick={() => bringToFront(selectedIds[0])} className="flex-1 px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs">{t('layers.top')}</button>
          <button onClick={() => moveUp(selectedIds[0])} className="flex-1 px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs">{t('layers.up')}</button>
          <button onClick={() => moveDown(selectedIds[0])} className="flex-1 px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs">{t('layers.down')}</button>
          <button onClick={() => sendToBack(selectedIds[0])} className="flex-1 px-2 py-1 rounded bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs">{t('layers.bottom')}</button>
        </div>
      )}
    </div>
  );
}
