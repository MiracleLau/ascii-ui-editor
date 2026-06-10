import { useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';

export function useKeyboard(containerRef: React.RefObject<HTMLElement | null>) {
  const store = useEditorStore();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return;

      const isCtrl = e.ctrlKey || e.metaKey;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        store.selectedIds.forEach(id => store.removeItem(id));
      }

      if (isCtrl && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        store.undo();
      }

      if (isCtrl && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        store.redo();
      }

      if (isCtrl && e.key === 'Z') {
        e.preventDefault();
        store.redo();
      }

      if (isCtrl && e.key === 'c') {
        e.preventDefault();
        store.copySelected();
      }

      if (isCtrl && e.key === 'v') {
        e.preventDefault();
        store.pasteClipboard();
      }

      if (isCtrl && e.key === 'd') {
        e.preventDefault();
        const id = store.selectedIds[0];
        if (id) store.duplicateItem(id);
      }

      if (isCtrl && e.key === 'a') {
        e.preventDefault();
        store.selectAll();
      }

      if (e.key === 'Escape') {
        store.selectNone();
      }

      if (e.key.startsWith('Arrow') && store.selectedIds.length > 0) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        const dx = e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0;
        const dy = e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0;
        store.selectedIds.forEach(id => store.moveItem(id, dx, dy));
      }
    };

    el.addEventListener('keydown', handler);
    return () => el.removeEventListener('keydown', handler);
  }, [containerRef, store]);
}
