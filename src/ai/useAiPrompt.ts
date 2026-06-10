import { useState, useCallback } from 'react';
import { useEditorStore } from '../store/editorStore';
import { generateLayout } from './provider';
import type { CanvasItem } from '../types/component';
import type { AiConfig, AiLayoutResponse } from './types';
import { AI_STORAGE_KEY } from './config';

export function useAiPrompt() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AiLayoutResponse | null>(null);
  const [config, setConfigState] = useState<AiConfig>(() => {
    try {
      const saved = localStorage.getItem(AI_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch { /* */ }
    return { provider: 'openai', apiKey: '' };
  });

  const saveConfig = useCallback((cfg: AiConfig) => {
    setConfigState(cfg);
    localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(cfg));
  }, []);

  const generate = useCallback(async (prompt: string) => {
    const { document } = useEditorStore.getState();
    setLoading(true);
    setResponse(null);
    try {
      const res = await generateLayout(config, {
        prompt,
        canvasWidth: document.width,
        canvasHeight: document.height,
      });
      setResponse(res);
      if (res.success && res.components) {
        const { items } = useEditorStore.getState();
        const newItems: CanvasItem[] = res.components.map((def, i) => ({
          id: crypto.randomUUID(),
          type: def.type as CanvasItem['type'],
          x: def.x,
          y: def.y,
          width: def.width,
          height: def.height,
          zIndex: items.length + i,
          parentId: def.parentId || null,
          locked: false,
          visible: true,
          props: def.props,
        }));
        useEditorStore.setState({ items: [...items, ...newItems] });
      }
      return res;
    } finally {
      setLoading(false);
    }
  }, [config]);

  return { config, saveConfig, loading, response, generate };
}
