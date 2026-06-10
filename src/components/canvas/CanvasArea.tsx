import { useCallback, useEffect, useRef, useState, type DragEvent } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { ComponentType } from '../../types/component';
import { templateMap } from '../../templates';
import { CanvasItemRenderer } from './CanvasItem';
import { SelectionBox } from './SelectionBox';

const PX_PER_CHAR_W = 16;
const PX_PER_CHAR_H = 24;

export function CanvasArea() {
  const store = useEditorStore;
  const { items, document: doc, zoom, selectedIds } = useEditorStore();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [livePos, setLivePos] = useState<Record<string, { x: number; y: number }>>({});
  const [boxSelect, setBoxSelect] = useState<{ startX: number; startY: number; currentX: number; currentY: number } | null>(null);
  const [dragActive, setDragActive] = useState<'drag' | 'resize' | 'select' | null>(null);
  const d = useRef({ id: '', startX: 0, startY: 0, origX: 0, origY: 0, origW: 0, origH: 0, edge: '' });
  const dropGuard = useRef(false);

  const rootItems = items.filter(i => !i.parentId);
  const childrenMap = new Map<string, typeof items>();
  for (const item of items) {
    if (item.parentId) {
      const list = childrenMap.get(item.parentId) || [];
      list.push(item);
      childrenMap.set(item.parentId, list);
    }
  }

  function pos(item: { id: string; x: number; y: number }) {
    return livePos[item.id] || { x: item.x, y: item.y };
  }

  // === Document-level handlers for smooth drag/resize/select ===
  useEffect(() => {
    if (!dragActive) return;

    const onMove = (e: MouseEvent) => {
      if (dragActive === 'drag') {
        const dx = Math.round((e.clientX - d.current.startX) / PX_PER_CHAR_W);
        const dy = Math.round((e.clientY - d.current.startY) / PX_PER_CHAR_H);
        setLivePos({ [d.current.id]: { x: d.current.origX + dx, y: d.current.origY + dy } });
      }
      if (dragActive === 'resize') {
        const dx = Math.round((e.clientX - d.current.startX) / PX_PER_CHAR_W);
        const dy = Math.round((e.clientY - d.current.startY) / PX_PER_CHAR_H);
        let dw = 0, dh = 0;
        if (d.current.edge.includes('e')) dw = dx;
        if (d.current.edge.includes('w')) dw = -dx;
        if (d.current.edge.includes('s')) dh = dy;
        if (d.current.edge.includes('n')) dh = -dy;
        store.getState().updateItem(d.current.id, {
          width: Math.max(4, d.current.origW + dw),
          height: Math.max(2, d.current.origH + dh),
        });
      }
      if (dragActive === 'select') {
        const r = canvasRef.current?.getBoundingClientRect();
        if (r) setBoxSelect(b => b ? { ...b, currentX: e.clientX - r.left, currentY: e.clientY - r.top } : null);
      }
    };

    const onUp = (e: MouseEvent) => {
      if (dragActive === 'drag') {
        const dx = Math.round((e.clientX - d.current.startX) / PX_PER_CHAR_W);
        const dy = Math.round((e.clientY - d.current.startY) / PX_PER_CHAR_H);
        const newX = Math.max(0, d.current.origX + dx);
        const newY = Math.max(0, d.current.origY + dy);
        const state = store.getState();

        state.updateItem(d.current.id, { x: newX, y: newY });

        setLivePos({});
      }
      if (dragActive === 'select') {
        if (boxSelect) {
          const ex = boxSelect.currentX;
          const ey = boxSelect.currentY;
          const dist = Math.hypot(ex - boxSelect.startX, ey - boxSelect.startY);
          if (dist < 3) {
            store.getState().selectNone();
          } else {
            const mx = Math.min(boxSelect.startX, ex);
            const Mx = Math.max(boxSelect.startX, ex);
            const my = Math.min(boxSelect.startY, ey);
            const My = Math.max(boxSelect.startY, ey);
            const sel = store.getState().items.filter(i => {
              const ix = i.x * PX_PER_CHAR_W * zoom;
              const iy = i.y * PX_PER_CHAR_H * zoom;
              const iw = i.width * PX_PER_CHAR_W * zoom;
              const ih = i.height * PX_PER_CHAR_H * zoom;
              return ix < Mx && ix + iw > mx && iy < My && iy + ih > my;
            });
            if (sel.length > 0) {
              const s = store.getState();
              s.selectItem(sel[0].id, false);
              for (let i = 1; i < sel.length; i++) s.selectItem(sel[i].id, true);
            }
          }
        }
        setBoxSelect(null);
      }
      setDragActive(null);
    };

    globalThis.document.addEventListener('mousemove', onMove);
    globalThis.document.addEventListener('mouseup', onUp);
    return () => {
      globalThis.document.removeEventListener('mousemove', onMove);
      globalThis.document.removeEventListener('mouseup', onUp);
    };
  }, [dragActive, boxSelect, store, zoom]);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain') as ComponentType;
    if (!type || !templateMap.has(type)) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round((e.clientX - rect.left) / zoom / PX_PER_CHAR_W);
    const y = Math.round((e.clientY - rect.top) / zoom / PX_PER_CHAR_H);
    store.getState().addItem(type, Math.max(1, x), Math.max(1, y));
    dropGuard.current = true;
    setTimeout(() => { dropGuard.current = false; }, 100);
  }, [zoom, store]);

  const handleChildDrop = useCallback((parentId: string, e: DragEvent) => {
    e.preventDefault();
    const type = e.dataTransfer.getData('text/plain') as ComponentType;
    if (!type || !templateMap.has(type)) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round((e.clientX - rect.left) / zoom / PX_PER_CHAR_W);
    const y = Math.round((e.clientY - rect.top) / zoom / PX_PER_CHAR_H);
    store.getState().addChildItem(parentId, type, Math.max(1, x), Math.max(1, y));
  }, [zoom, store]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1) {
      if (canvasRef.current) {
        canvasRef.current.style.cursor = 'grabbing';
        const start = { x: e.clientX, y: e.clientY, l: canvasRef.current.scrollLeft, t: canvasRef.current.scrollTop };
        const onMove = (ev: MouseEvent) => {
          if (canvasRef.current) {
            canvasRef.current.scrollLeft = start.l - (ev.clientX - start.x);
            canvasRef.current.scrollTop = start.t - (ev.clientY - start.y);
          }
        };
        const onUp = () => {
          if (canvasRef.current) canvasRef.current.style.cursor = '';
          globalThis.document.removeEventListener('mousemove', onMove);
          globalThis.document.removeEventListener('mouseup', onUp);
        };
        globalThis.document.addEventListener('mousemove', onMove);
        globalThis.document.addEventListener('mouseup', onUp);
      }
      return;
    }

    if (dropGuard.current) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    const target = e.target as HTMLElement;
    if (rect && (target === canvasRef.current || target.closest('.canvas-grid'))) {
      setDragActive('select');
      setBoxSelect({
        startX: e.clientX - rect.left,
        startY: e.clientY - rect.top,
        currentX: e.clientX - rect.left,
        currentY: e.clientY - rect.top,
      });
    }
  }, [store, dropGuard]);

  const handleCanvasMouseDown = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const state = store.getState();
    const isMulti = e.shiftKey || e.ctrlKey || e.metaKey;
    state.selectItem(id, isMulti);
    const item = state.items.find(i => i.id === id);
    if (!item || item.locked) return;
    d.current = { id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y, origW: item.width, origH: item.height, edge: '' };
    setLivePos({ [id]: { x: item.x, y: item.y } });
    setDragActive('drag');
  }, [store]);

  const handleResizeStart = useCallback((id: string, edge: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const state = store.getState();
    const item = state.items.find(i => i.id === id);
    if (!item || item.locked) return;
    d.current = { id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y, origW: item.width, origH: item.height, edge };
    setDragActive('resize');
  }, [store]);

  const selectionRect = boxSelect ? (() => {
    const l = Math.min(boxSelect.startX, boxSelect.currentX);
    const t = Math.min(boxSelect.startY, boxSelect.currentY);
    return { left: l, top: t, width: Math.abs(boxSelect.currentX - boxSelect.startX), height: Math.abs(boxSelect.currentY - boxSelect.startY) };
  })() : null;

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-full overflow-auto bg-gray-800 select-none"
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      onMouseDown={handleMouseDown}
    >
      <div
        className="canvas-grid relative"
        style={{
          width: doc.width * PX_PER_CHAR_W * zoom,
          height: doc.height * PX_PER_CHAR_H * zoom,
          backgroundImage: `linear-gradient(var(--grid-color, rgba(255,255,255,0.03)) 1px, transparent 1px), linear-gradient(90deg, var(--grid-color, rgba(255,255,255,0.03)) 1px, transparent 1px)`,
          backgroundSize: `${PX_PER_CHAR_W * zoom}px ${PX_PER_CHAR_H * zoom}px`,
          margin: '24px',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ transform: `scale(${zoom})`, transformOrigin: '0 0' }}
        >
          {rootItems.map(item => {
            const p = pos(item);
            return (
              <CanvasItemRenderer
                key={item.id}
                item={{ ...item, x: p.x, y: p.y }}
                children={childrenMap.get(item.id) || []}
                selectedIds={selectedIds}
                livePos={livePos}
                onMouseDown={handleCanvasMouseDown}
                onResizeStart={handleResizeStart}
                onChildDrop={handleChildDrop}
              />
            );
          })}
        </div>
      </div>
      <SelectionBox rect={selectionRect} />
    </div>
  );
}
