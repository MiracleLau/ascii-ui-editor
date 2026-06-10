import { useEditorStore } from '../../store/editorStore';
import { useT, useLang } from '../../i18n';
import { useTheme } from '../../theme';

export function Toolbar() {
  const t = useT();
  const [lang, setLang] = useLang();
  const { theme, toggle } = useTheme();
  const { viewMode, setViewMode, undo, redo, clearCanvas, zoom, setZoom, alignItems, distributeItems, selectedIds } = useEditorStore();
  const hasMulti = selectedIds.length >= 2;
  const hasTriple = selectedIds.length >= 3;

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-gray-900 border-b border-gray-700 text-sm">
      <span className="font-bold text-gray-300 mr-2">ASCII UI Editor</span>

      <div className="flex gap-1 border-r border-gray-700 pr-2">
        <button onClick={undo} className="px-2 py-1 rounded hover:bg-gray-700 text-gray-400 hover:text-gray-200" title={t('common.undo') + ' (Ctrl+Z)'}>↩</button>
        <button onClick={redo} className="px-2 py-1 rounded hover:bg-gray-700 text-gray-400 hover:text-gray-200" title={t('common.redo') + ' (Ctrl+Shift+Z)'}>↪</button>
      </div>

      <div className="flex gap-1 border-r border-gray-700 pr-2">
        <button onClick={() => clearCanvas()} className="px-2 py-1 rounded hover:bg-gray-700 text-gray-400 hover:text-red-400" title={t('common.clear')}>🗑</button>
      </div>

      <div className="flex gap-1 border-r border-gray-700 pr-2 items-center">
        <span className="text-gray-500 text-xs mr-1">{t('common.align')}</span>
        <button onClick={() => alignItems('left')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤⎯</button>
        <button onClick={() => alignItems('center')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤⬤</button>
        <button onClick={() => alignItems('right')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⎯⬤</button>
        <button onClick={() => alignItems('top')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤⎸</button>
        <button onClick={() => alignItems('middle')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤⬤</button>
        <button onClick={() => alignItems('bottom')} disabled={!hasMulti} className={`px-2 py-1 rounded text-xs ${hasMulti ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⎸⬤</button>
        <span className="text-gray-600 mx-1">|</span>
        <button onClick={() => distributeItems('horizontal')} disabled={!hasTriple} className={`px-2 py-1 rounded text-xs ${hasTriple ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤…⬤</button>
        <button onClick={() => distributeItems('vertical')} disabled={!hasTriple} className={`px-2 py-1 rounded text-xs ${hasTriple ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'text-gray-700'}`}>⬤…⬤</button>
      </div>

      <div className="flex gap-1 border-r border-gray-700 pr-2">
        <button onClick={() => setViewMode('design')} className={`px-3 py-1 rounded ${viewMode === 'design' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}>{t('common.design')}</button>
        <button onClick={() => setViewMode('preview')} className={`px-3 py-1 rounded ${viewMode === 'preview' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'}`}>{t('common.preview')}</button>
      </div>

      <div className="flex items-center gap-1 text-gray-400">
        <span>{t('common.zoom')}:</span>
        <button onClick={() => setZoom(zoom - 0.25)} className="px-1 hover:text-gray-200">−</button>
        <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(zoom + 0.25)} className="px-1 hover:text-gray-200">+</button>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button
          onClick={toggle}
          className="px-2 py-1 rounded text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-200"
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >{theme === 'dark' ? '☀' : '☾'}</button>
        <button
          onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
          className="px-2 py-1 rounded text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-200"
        >{lang === 'en' ? '中文' : 'EN'}</button>
      </div>
    </div>
  );
}
