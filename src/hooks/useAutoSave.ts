import { useEffect, useCallback } from 'react';
import { useEditorStore } from '../store/editorStore';

const STORAGE_KEY = 'ascii-ui-editor-project';

export function useAutoSave() {
  const store = useEditorStore;

  const save = useCallback(() => {
    const state = store.getState();
    const data = {
      document: state.document,
      items: state.items,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // storage full or unavailable
    }
  }, [store]);

  const load = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.items) {
        store.setState({ items: data.items, document: data.document });
      }
    } catch {
      // corrupted data
    }
  }, [store]);

  const exportToFile = useCallback(() => {
    const state = store.getState();
    const data = {
      format: 'ascii-ui-v1',
      canvas: { width: state.document.width, height: state.document.height },
      components: state.items.map(i => ({
        id: i.id, type: i.type,
        x: i.x, y: i.y, width: i.width, height: i.height,
        zIndex: i.zIndex, parentId: i.parentId,
        locked: i.locked, visible: i.visible,
        props: i.props,
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.document.name || 'project'}.ascii-ui.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [store]);

  const importFromFile = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (data.format === 'ascii-ui-v1' && data.components) {
          store.setState({
            items: data.components,
            document: {
              name: file.name.replace(/\.ascii-ui\.json$/, ''),
              width: data.canvas.width,
              height: data.canvas.height,
              gridSize: 1,
            },
          });
        }
      } catch {
        alert('文件格式错误');
      }
    };
    input.click();
  }, [store]);

  useEffect(() => {
    const interval = setInterval(save, 10000);
    return () => clearInterval(interval);
  }, [save]);

  return { save, load, exportToFile, importFromFile };
}
