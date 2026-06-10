import type { CanvasItem, ComponentType } from './component';

export interface EditorDocument {
  name: string;
  width: number;
  height: number;
  gridSize: number;
}

export interface EditorHistory {
  past: CanvasItem[][];
  future: CanvasItem[][];
}

export interface EditorStore {
  document: EditorDocument;
  items: CanvasItem[];
  selectedIds: string[];
  clipboard: CanvasItem[] | null;
  history: EditorHistory;
  viewMode: 'design' | 'preview';
  zoom: number;

  addItem: (type: ComponentType, x: number, y: number) => string;
  addChildItem: (parentId: string, type: ComponentType, x: number, y: number) => string;
  setParent: (id: string, parentId: string | null) => void;
  removeItem: (id: string) => void;
  removeItemWithChildren: (id: string) => void;
  updateItem: (id: string, partial: Partial<CanvasItem>) => void;
  moveItem: (id: string, dx: number, dy: number) => void;
  resizeItem: (id: string, dw: number, dh: number) => void;
  selectItem: (id: string, multi?: boolean) => void;
  selectNone: () => void;
  selectAll: () => void;
  duplicateItem: (id: string) => void;
  copySelected: () => void;
  pasteClipboard: () => void;
  undo: () => void;
  redo: () => void;
  clearCanvas: () => void;
  setViewMode: (mode: 'design' | 'preview') => void;
  setZoom: (zoom: number) => void;
  alignItems: (direction: 'left' | 'center' | 'right' | 'top' | 'middle' | 'bottom') => void;
  distributeItems: (direction: 'horizontal' | 'vertical') => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;
  moveUp: (id: string) => void;
  moveDown: (id: string) => void;
}
