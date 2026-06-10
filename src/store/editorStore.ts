import { create } from 'zustand';
import type { CanvasItem } from '../types/component';
import { ComponentType } from '../types/component';
import type { EditorStore } from '../types/editor';
import { templateMap } from '../templates';

export const CONTAINER_TYPES = new Set([
  ComponentType.Window, ComponentType.Card, ComponentType.Modal, ComponentType.Tabs,
]);

export const useEditorStore = create<EditorStore>((set, get) => ({
  document: {
    name: '未命名项目',
    width: 80,
    height: 40,
    gridSize: 1,
  },

  items: [],
  selectedIds: [],
  clipboard: null,
  history: { past: [], future: [] },
  viewMode: 'design',
  zoom: 1,

  addItem: (type, x, y) => {
    const { items } = get();
    const id = crypto.randomUUID();
    const tmpl = templateMap.get(type)!;
    const newItem: CanvasItem = {
      id, type, x, y,
      width: tmpl.defaultWidth,
      height: tmpl.defaultHeight,
      zIndex: items.length,
      parentId: null,
      locked: false,
      visible: true,
      props: { ...tmpl.defaultProps },
    };
    set(s => ({ items: [...s.items, newItem], selectedIds: [id] }));
    return id;
  },

  addChildItem: (parentId, type, x, y) => {
    const { items } = get();
    const parent = items.find(i => i.id === parentId);
    if (!parent) return '';
    const id = crypto.randomUUID();
    const tmpl = templateMap.get(type)!;
    const newItem: CanvasItem = {
      id, type,
      x: Math.max(1, x - parent.x),
      y: Math.max(1, y - parent.y),
      width: Math.min(tmpl.defaultWidth, parent.width - 2),
      height: Math.min(tmpl.defaultHeight, parent.height - 2),
      zIndex: items.length,
      parentId, locked: false, visible: true,
      props: { ...tmpl.defaultProps },
    };
    set(s => ({ items: [...s.items, newItem], selectedIds: [id] }));
    return id;
  },

  setParent: (id, parentId) => {
    set(s => ({
      items: s.items.map(i => i.id === id ? { ...i, parentId } : i),
    }));
  },

  removeItem: (id) => {
    set(s => ({
      items: s.items.filter(i => i.id !== id && i.parentId !== id),
      selectedIds: s.selectedIds.filter(sid => sid !== id),
    }));
  },

  removeItemWithChildren: (id) => {
    const { items } = get();
    const idsToRemove = new Set<string>([id]);
    items.forEach(i => {
      if (i.parentId === id || i.id === id) idsToRemove.add(i.id);
    });
    set(s => ({
      items: s.items.filter(i => !idsToRemove.has(i.id)),
      selectedIds: s.selectedIds.filter(sid => !idsToRemove.has(sid)),
    }));
  },

  updateItem: (id, partial) => {
    set(s => ({
      items: s.items.map(i => i.id === id ? { ...i, ...partial } : i),
    }));
  },

  moveItem: (id, dx, dy) => {
    const { document } = get();
    const gs = document.gridSize;
    set(s => ({
      items: s.items.map(i => {
        if (i.id !== id) return i;
        const newX = Math.max(0, i.x + dx);
        const newY = Math.max(0, i.y + dy);
        return {
          ...i,
          x: Math.round(newX / gs) * gs,
          y: Math.round(newY / gs) * gs,
        };
      }),
    }));
  },

  resizeItem: (id, dw, dh) => {
    const { document } = get();
    const gs = document.gridSize;
    set(s => ({
      items: s.items.map(i => {
        if (i.id !== id) return i;
        const newW = Math.max(2, i.width + dw);
        const newH = Math.max(1, i.height + dh);
        return {
          ...i,
          width: Math.max(2, Math.round(newW / gs) * gs),
          height: Math.max(1, Math.round(newH / gs) * gs),
        };
      }),
    }));
  },

  selectItem: (id, multi) => {
    set(s => ({
      selectedIds: multi
        ? (s.selectedIds.includes(id)
          ? s.selectedIds.filter(sid => sid !== id)
          : [...s.selectedIds, id])
        : [id],
    }));
  },

  selectNone: () => set({ selectedIds: [] }),

  selectAll: () => set(s => ({ selectedIds: s.items.map(i => i.id) })),

  duplicateItem: (id) => {
    const { items } = get();
    const source = items.find(i => i.id === id);
    if (!source) return;
    const newItem: CanvasItem = {
      ...source,
      id: crypto.randomUUID(),
      x: source.x + 2,
      y: source.y + 2,
      zIndex: items.length,
    };
    set(s => ({ items: [...s.items, newItem], selectedIds: [newItem.id] }));
  },

  copySelected: () => {
    const { items, selectedIds } = get();
    set({ clipboard: items.filter(i => selectedIds.includes(i.id)) });
  },

  pasteClipboard: () => {
    const { clipboard, items } = get();
    if (!clipboard) return;
    const newItems = clipboard.map((item, idx) => ({
      ...item,
      id: crypto.randomUUID(),
      x: item.x + 2,
      y: item.y + 2,
      zIndex: items.length + idx,
    }));
    set(s => ({
      items: [...s.items, ...newItems],
      selectedIds: newItems.map(i => i.id),
    }));
  },

  undo: () => {
    const { history } = get();
    if (history.past.length === 0) return;
    const prev = history.past[history.past.length - 1];
    set(s => ({
      items: prev,
      history: {
        past: s.history.past.slice(0, -1),
        future: [s.items, ...s.history.future],
      },
    }));
  },

  redo: () => {
    const { history } = get();
    if (history.future.length === 0) return;
    const next = history.future[0];
    set(s => ({
      items: next,
      history: {
        past: [...s.history.past, s.items],
        future: s.history.future.slice(1),
      },
    }));
  },

  clearCanvas: () => set({ items: [], selectedIds: [] }),

  setViewMode: (mode) => set({ viewMode: mode }),

  setZoom: (zoom) => set({ zoom: Math.max(0.25, Math.min(2, zoom)) }),

  bringToFront: (id) => {
    const { items } = get();
    const maxZ = Math.max(...items.map(i => i.zIndex));
    set(s => ({
      items: s.items.map(i => i.id === id ? { ...i, zIndex: maxZ + 1 } : i),
    }));
  },

  sendToBack: (id) => {
    const { items } = get();
    const minZ = Math.min(...items.map(i => i.zIndex));
    set(s => ({
      items: s.items.map(i => i.id === id ? { ...i, zIndex: minZ - 1 } : i),
    }));
  },

  moveUp: (id) => {
    const { items } = get();
    const item = items.find(i => i.id === id);
    if (!item) return;
    const above = items.filter(i => i.zIndex > item.zIndex).sort((a, b) => a.zIndex - b.zIndex);
    if (above.length === 0) return;
    set(s => ({
      items: s.items.map(i => {
        if (i.id === id) return { ...i, zIndex: above[0].zIndex };
        if (i.id === above[0].id) return { ...i, zIndex: item.zIndex };
        return i;
      }),
    }));
  },

  moveDown: (id) => {
    const { items } = get();
    const item = items.find(i => i.id === id);
    if (!item) return;
    const below = items.filter(i => i.zIndex < item.zIndex).sort((a, b) => b.zIndex - a.zIndex);
    if (below.length === 0) return;
    set(s => ({
      items: s.items.map(i => {
        if (i.id === id) return { ...i, zIndex: below[0].zIndex };
        if (i.id === below[0].id) return { ...i, zIndex: item.zIndex };
        return i;
      }),
    }));
  },

  alignItems: (direction) => {
    const { items, selectedIds } = get();
    const selected = items.filter(i => selectedIds.includes(i.id));
    if (selected.length < 2) return;
    const bounds = {
      left: Math.min(...selected.map(i => i.x)),
      top: Math.min(...selected.map(i => i.y)),
      right: Math.max(...selected.map(i => i.x + i.width)),
      bottom: Math.max(...selected.map(i => i.y + i.height)),
      width: 0,
      height: 0,
    };
    bounds.width = bounds.right - bounds.left;
    bounds.height = bounds.bottom - bounds.top;
    const updated = items.map(i => {
      if (!selectedIds.includes(i.id)) return i;
      switch (direction) {
        case 'left': return { ...i, x: bounds.left };
        case 'center': return { ...i, x: bounds.left + Math.floor((bounds.width - i.width) / 2) };
        case 'right': return { ...i, x: bounds.right - i.width };
        case 'top': return { ...i, y: bounds.top };
        case 'middle': return { ...i, y: bounds.top + Math.floor((bounds.height - i.height) / 2) };
        case 'bottom': return { ...i, y: bounds.bottom - i.height };
        default: return i;
      }
    });
    set({ items: updated });
  },

  distributeItems: (direction) => {
    const { items, selectedIds } = get();
    const selected = items.filter(i => selectedIds.includes(i.id));
    if (selected.length < 3) return;
    const sorted = [...selected].sort((a, b) =>
      direction === 'horizontal' ? a.x - b.x : a.y - b.y
    );
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const gap = direction === 'horizontal'
      ? Math.floor((last.x - first.x) / (sorted.length - 1))
      : Math.floor((last.y - first.y) / (sorted.length - 1));
    const updated = items.map(i => {
      const idx = sorted.findIndex(s => s.id === i.id);
      if (idx < 0) return i;
      return direction === 'horizontal'
        ? { ...i, x: first.x + gap * idx }
        : { ...i, y: first.y + gap * idx };
    });
    set({ items: updated });
  },
}));
