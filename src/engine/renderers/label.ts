import type { Renderer } from '../../types/renderer';
import { displayWidth } from '../utils';

export const renderLabel: Renderer = (props, w) => {
  const text = (props.text as string) || '';
  const align = (props.align as string) || 'left';
  const dw = displayWidth(text);
  if (dw >= w) return [text.slice(0, Math.min(w, text.length))];
  const pad = w - dw;
  switch (align) {
    case 'right': return [' '.repeat(pad) + text];
    case 'center': {
      const l = Math.floor(pad / 2);
      return [' '.repeat(l) + text + ' '.repeat(pad - l)];
    }
    default: return [text + ' '.repeat(pad)];
  }
};
