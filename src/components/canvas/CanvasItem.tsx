import { type CanvasItem } from '../../types/component';
import { templateMap } from '../../templates';

export function CanvasItemRenderer({
  item,
  children,
  selectedIds,
  livePos,
  onMouseDown,
  onResizeStart,
  onChildDrop,
}: {
  item: CanvasItem;
  children: CanvasItem[];
  selectedIds: string[];
  livePos?: Record<string, { x: number; y: number }>;
  onMouseDown: (id: string, e: React.MouseEvent) => void;
  onResizeStart: (id: string, edge: string, e: React.MouseEvent) => void;
  onChildDrop?: (parentId: string, e: React.DragEvent) => void;
}) {
  const tmpl = templateMap.get(item.type);
  const isContainer = tmpl?.category === 'container';
  const isSelected = selectedIds.includes(item.id);

  return (
    <div
      onMouseDown={(e) => onMouseDown(item.id, e)}
      className="absolute"
      style={{
        left: item.x * 16,
        top: item.y * 24,
        width: item.width * 16,
        height: item.height * 24,
        zIndex: item.zIndex,
      }}
      onDragOver={isContainer ? (e) => { e.preventDefault(); e.stopPropagation(); } : undefined}
      onDrop={isContainer ? (e) => { e.preventDefault(); e.stopPropagation(); onChildDrop?.(item.id, e); } : undefined}
    >
      <div
        className={`w-full h-full border ${
          isSelected ? 'border-blue-400 bg-blue-500/10' : 'border-transparent hover:border-gray-500/50'
        } rounded relative overflow-hidden`}
      >
        <div className="text-[11px] leading-[18px] font-mono text-gray-400 whitespace-pre overflow-hidden p-0.5 px-1 select-none bg-gray-900/60">
          {tmpl?.icon} {tmpl?.label || item.type}
        </div>

        {isContainer && children.length > 0 && (
          <div className="absolute inset-0" style={{ top: '20px' }}>
            {children.map(child => {
              const p = (livePos && livePos[child.id]) || { x: child.x, y: child.y };
              return (
                <CanvasItemRenderer
                  key={child.id}
                  item={{ ...child, x: p.x, y: p.y }}
                  children={[]}
                  selectedIds={selectedIds}
                  livePos={livePos}
                  onMouseDown={onMouseDown}
                  onResizeStart={onResizeStart}
                />
              );
            })}
          </div>
        )}

        {isSelected && (
          <>
            <div className="absolute top-0 left-0 w-2 h-2 bg-blue-400 cursor-nw-resize z-10"
              onMouseDown={(e) => { e.stopPropagation(); onResizeStart(item.id, 'nw', e); }} />
            <div className="absolute top-0 right-0 w-2 h-2 bg-blue-400 cursor-ne-resize z-10"
              onMouseDown={(e) => { e.stopPropagation(); onResizeStart(item.id, 'ne', e); }} />
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-blue-400 cursor-sw-resize z-10"
              onMouseDown={(e) => { e.stopPropagation(); onResizeStart(item.id, 'sw', e); }} />
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-blue-400 cursor-se-resize z-10"
              onMouseDown={(e) => { e.stopPropagation(); onResizeStart(item.id, 'se', e); }} />
          </>
        )}
      </div>
    </div>
  );
}
