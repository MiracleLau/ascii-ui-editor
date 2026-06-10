import type { Renderer } from '../../types/renderer';

export const renderIcon: Renderer = (props, w) => {
  const type = (props.type as string) || 'star';
  const map: Record<string, string> = { star: '★', dot: '•', box: '■', arrow: '▶' };
  return [(map[type] || '●').repeat(Math.max(1, w))];
};
