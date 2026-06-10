import { useState, useRef } from 'react';
import { useAiPrompt } from '../../ai/useAiPrompt';
import { visionToLayout } from '../../ai/vision';
import { asciiToCode } from '../../ai/codegen';
import { PROVIDER_OPTIONS } from '../../ai/config';
import { useEditorStore } from '../../store/editorStore';
import { renderToAscii } from '../../engine/renderer';
import { useT } from '../../i18n';

type AiMode = 'prompt' | 'vision' | 'codegen';

export function AiPanel() {
  const t = useT();
  const { config, saveConfig, loading, response, generate } = useAiPrompt();
  const [mode, setMode] = useState<AiMode>('prompt');
  const [prompt, setPrompt] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [visionResult, setVisionResult] = useState<string | null>(null);
  const [codeResult, setCodeResult] = useState<string | null>(null);
  const [visionLoading, setVisionLoading] = useState(false);
  const [codeLoading, setCodeLoading] = useState(false);
  const [visionError, setVisionError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    await generate(prompt.trim());
  };

  const handleVisionUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVisionLoading(true); setVisionError(null); setVisionResult(null);
    try {
      const b64 = await fileToBase64(file);
      const { document } = useEditorStore.getState();
      const res = await visionToLayout(config, b64, document.width, document.height);
      if (res.success && res.components) {
        const { items } = useEditorStore.getState();
        const newItems = res.components.map((def: any, i: number) => ({
          id: crypto.randomUUID(), type: def.type as any,
          x: def.x, y: def.y, width: def.width, height: def.height,
          zIndex: items.length + i, parentId: null, locked: false, visible: true, props: def.props,
        }));
        useEditorStore.setState({ items: [...items, ...newItems] });
        setVisionResult(`${res.components.length} ${t('ai.components')}`);
      } else {
        setVisionError(res.error || 'parse error');
      }
    } catch (err: any) { setVisionError(err.message); }
    finally { setVisionLoading(false); if (fileInputRef.current) fileInputRef.current.value = ''; }
  };

  const handleCodegen = async () => {
    const { items, document } = useEditorStore.getState();
    if (items.length === 0) return;
    setCodeLoading(true); setCodeResult(null);
    try {
      const ascii = renderToAscii(items, document.width, document.height);
      setCodeResult(await asciiToCode(config, ascii));
    } catch (err: any) { setCodeResult(`// error: ${err.message}`); }
    finally { setCodeLoading(false); }
  };

  return (
    <div className="p-2 text-xs">
      <div className="flex gap-1 mb-2">
        {(['prompt', 'vision', 'codegen'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`flex-1 py-1.5 rounded text-xs font-medium ${mode === m ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
            {m === 'prompt' ? '📝 ' + t('ai.prompt') : m === 'vision' ? '📷 ' + t('ai.vision') : '💻 ' + t('ai.codegen')}
          </button>
        ))}
      </div>

      <button onClick={() => setShowConfig(!showConfig)} className="w-full mb-2 px-2 py-1 rounded text-xs text-gray-500 hover:text-gray-300 bg-gray-800/50">
        {showConfig ? '▲' : '▼'} {t('ai.config')}
      </button>

      {showConfig && (
        <div className="mb-2 p-2 bg-gray-800 rounded space-y-1.5">
          <select value={config.provider} onChange={e => saveConfig({ ...config, provider: e.target.value as any })}
            className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-gray-200">
            {PROVIDER_OPTIONS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          {config.provider === 'custom' ? (
            <input type="text" value={config.model || ''} onChange={e => saveConfig({ ...config, model: e.target.value })}
              placeholder="Model (e.g. gpt-4o)" className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-gray-200" />
          ) : (
            <select value={config.model || ''} onChange={e => saveConfig({ ...config, model: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-gray-200">
              <option value="">{config.provider === 'anthropic' ? 'claude-sonnet-4-20250514' : 'gpt-4o'}</option>
              {PROVIDER_OPTIONS.find(p => p.value === config.provider)?.models.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          )}
          <input type="password" value={config.apiKey} onChange={e => saveConfig({ ...config, apiKey: e.target.value })}
            placeholder={t('ai.apiKey')} className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-gray-200" />
          {config.provider === 'custom' && (
            <input type="text" value={config.endpoint || ''} onChange={e => saveConfig({ ...config, endpoint: e.target.value })}
              placeholder={t('ai.endpoint')} className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-xs text-gray-200" />
          )}
        </div>
      )}

      {mode === 'prompt' && (
        <>
          <div className="flex gap-2 mb-2">
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder={t('ai.placeholder')} rows={3}
              className="flex-1 bg-gray-800 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-200 resize-none focus:outline-none focus:border-blue-500"
              onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleGenerate(); }} />
          </div>
          <button onClick={handleGenerate} disabled={loading || !prompt.trim() || !config.apiKey}
            className="w-full py-1.5 rounded text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white disabled:bg-gray-700 disabled:text-gray-500">
            {loading ? t('ai.generating') : t('ai.generate')}
          </button>
          {response && (
            <div className="mt-2">{response.success
              ? <div className="text-green-400">{response.components?.length} {t('ai.components')}</div>
              : <div className="text-red-400">{t('ai.error')}: {response.error}</div>}
            </div>
          )}
        </>
      )}

      {mode === 'vision' && (
        <>
          <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handleVisionUpload} className="hidden" />
          <button onClick={() => fileInputRef.current?.click()} disabled={visionLoading || !config.apiKey}
            className="w-full py-4 rounded text-xs font-medium border-2 border-dashed border-gray-600 hover:border-blue-500 text-gray-400 hover:text-blue-400 disabled:opacity-50">
            {visionLoading ? t('ai.analyzing') : '📷 ' + t('ai.upload')}
          </button>
          {visionError && <div className="mt-2 text-red-400">{t('ai.error')}: {visionError}</div>}
          {visionResult && <div className="mt-2 text-green-400">{visionResult}</div>}
        </>
      )}

      {mode === 'codegen' && (
        <>
          <button onClick={handleCodegen} disabled={codeLoading || !config.apiKey}
            className="w-full py-1.5 rounded text-xs font-medium bg-green-600 hover:bg-green-500 text-white disabled:bg-gray-700 disabled:text-gray-500">
            {codeLoading ? t('ai.generating') : t('ai.codeBtn')}
          </button>
          {codeResult && (
            <div className="mt-2">
              <button onClick={() => navigator.clipboard.writeText(codeResult)} className="text-blue-400 hover:text-blue-300 text-[10px] mb-1">{t('ai.copyCode')}</button>
              <pre className="p-2 bg-gray-900 text-green-400 text-[10px] rounded overflow-auto max-h-48 border border-gray-700">{codeResult}</pre>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
