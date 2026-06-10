import type { Renderer } from '../../types/renderer';
import { repeat } from '../utils';

export const renderSlider: Renderer = (props, w, h) => {
  const min = (props.min as number) ?? 0;
  const max = (props.max as number) ?? 100;
  const value = (props.value as number) ?? 50;
  const orientation = (props.orientation as string) || 'horizontal';
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));

  if (orientation === 'vertical') {
    const trackH = Math.max(3, h);
    const filled = Math.round(ratio * (trackH - 1));
    const result: string[] = [];
    for (let i = 0; i < trackH; i++) {
      const rowFromBottom = trackH - 1 - i;
      if (rowFromBottom < filled) {
        result.push(`█${' '.repeat(Math.max(0, w - 1))}`);
      } else if (rowFromBottom === filled) {
        result.push(`●${' '.repeat(Math.max(0, w - 1))}`);
      } else {
        result.push(`│${' '.repeat(Math.max(0, w - 1))}`);
      }
    }
    return result;
  }

  const pos = Math.round(ratio * (w - 1));
  return [repeat('─', pos) + '●' + repeat('─', Math.max(0, w - pos - 1))];
};
