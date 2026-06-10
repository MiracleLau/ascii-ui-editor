export function SelectionBox({ rect }: { rect: { left: number; top: number; width: number; height: number } | null }) {
  if (!rect) return null;
  return (
    <div
      className="absolute border border-blue-400 bg-blue-500/10 pointer-events-none"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        zIndex: 9999,
      }}
    />
  );
}
