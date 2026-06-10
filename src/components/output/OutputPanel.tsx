import { useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { renderToAscii } from '../../engine/renderer';
import { generateMarkdown, generateJson, downloadFile } from '../../utils/export';
import { useT } from '../../i18n';

export function OutputPanel() {
  const t = useT();
  const { items, document } = useEditorStore();
  const [copied, setCopied] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [ascii, setAscii] = useState(t('output.empty'));
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const versionRef = useRef(0);

  useEffect(() => {
    const id = ++versionRef.current;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (id !== versionRef.current) return;
      if (items.length === 0) { setAscii(t('output.empty')); }
      else { try { setAscii(renderToAscii(items, document.width, document.height)); } catch { setAscii('render error'); } }
    }, 150);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [items, document, t]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ascii);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* */ }
  };

  return (
    <div className="border-t border-gray-700 bg-gray-900">
      <div className="flex items-center justify-between px-4 py-1.5">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('output.title')}</h3>
        <div className="flex gap-2 relative">
          <button onClick={handleCopy} className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium">
            {copied ? t('output.copied') : t('output.copy')}
          </button>
          <button onClick={() => setShowExport(!showExport)} className="px-3 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs font-medium">
            {t('common.export')} ▾
          </button>
          {showExport && (
            <div className="absolute bottom-full right-0 mb-1 bg-gray-800 border border-gray-700 rounded shadow-lg overflow-hidden z-50">
              <button onClick={() => { downloadFile(generateMarkdown(), 'ui-output.md', 'text/markdown'); setShowExport(false); }} className="block w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-gray-700 whitespace-nowrap">Markdown</button>
              <button onClick={() => { downloadFile(generateJson(), 'ui-output.json', 'application/json'); setShowExport(false); }} className="block w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-gray-700 whitespace-nowrap">JSON</button>
            </div>
          )}
        </div>
      </div>
      <pre className="p-4 bg-gray-950 text-green-400 text-xs leading-tight font-mono overflow-auto max-h-60 select-auto cursor-text">{ascii}</pre>
    </div>
  );
}
