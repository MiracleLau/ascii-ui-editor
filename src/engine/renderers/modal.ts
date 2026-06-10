import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderModal: Renderer = (props, w, h) => {
  const title = (props.title as string) || '';
  const result: string[] = [`┌${repeat('═', w - 2)}┐`];
  if (title) {
    const s = ` ${title} `;
    const dw = displayWidth(s);
    const extra = dw - s.length;
    const rp = w - 1 - extra;
    result.push(`║═${s}${repeat('═', rp - 3 - s.length)}║${' '.repeat(w - 1 - rp)}`);
  }
  for (let i = result.length; i < h - 1; i++) {
    result.push(`║${' '.repeat(w - 2)}║`);
  }
  result.push(`└${repeat('═', w - 2)}┘`);
  return result;
};
