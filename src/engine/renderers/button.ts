import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderButton: Renderer = (props, w, h) => {
  const text = (props.text as string) || '';
  const dw = displayWidth(text);
  const extra = dw - text.length;
  const rp = w - 1 - extra;
  const result: string[] = [`┌${repeat('─', w - 2)}┐`];
  const innerH = h - 2;
  const tr = Math.floor(innerH / 2);
  for (let i = 0; i < innerH; i++) {
    if (i === tr) {
      const l = Math.floor((rp - 1 - text.length) / 2);
      result.push(`│${' '.repeat(l)}${text}${' '.repeat(rp - 1 - l - text.length)}│${' '.repeat(w - 1 - rp)}`);
    } else {
      result.push(`│${' '.repeat(w - 2)}│`);
    }
  }
  result.push(`└${repeat('─', w - 2)}┘`);
  return result;
};
