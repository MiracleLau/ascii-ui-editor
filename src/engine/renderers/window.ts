import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderWindow: Renderer = (props, w, h) => {
  const title = (props.title as string) || '';
  const result: string[] = [`╔${repeat('═', w - 2)}╗`];
  if (title) {
    const s = ` ${title} `;
    const dw = displayWidth(s);
    const extra = dw - s.length;
    const rp = w - 1 - extra;
    const off = Math.floor((w - 2 - dw) / 2);
    result.push(`║${' '.repeat(off)}${s}${' '.repeat(rp - 1 - off - s.length)}║${' '.repeat(w - 1 - rp)}`);
  }
  for (let i = result.length; i < h - 1; i++) {
    result.push(`║${' '.repeat(w - 2)}║`);
  }
  result.push(`╚${repeat('═', w - 2)}╝`);
  return result;
};
