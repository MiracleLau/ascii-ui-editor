import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderList: Renderer = (props, w, h) => {
  const items = (props.items as string[]) || [];
  const selectedIndex = (props.selectedIndex as number) ?? -1;
  const result: string[] = [`┌${repeat('─', w - 2)}┐`];
  for (let i = 0; i < h - 2; i++) {
    if (i < items.length) {
      const prefix = i === selectedIndex ? '▶' : ' ';
      const lineText = ` ${prefix} ${items[i]} `;
      const dw = displayWidth(lineText);
      const extra = dw - lineText.length;
      const rp = w - 1 - extra;
      result.push(`│${lineText}${' '.repeat(rp - 1 - lineText.length)}│${' '.repeat(w - 1 - rp)}`);
    } else {
      result.push(`│${' '.repeat(w - 2)}│`);
    }
  }
  result.push(`└${repeat('─', w - 2)}┘`);
  return result;
};
