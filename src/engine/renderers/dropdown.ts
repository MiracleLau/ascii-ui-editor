import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderDropdown: Renderer = (props, w, h) => {
  const options = (props.options as string[]) || [];
  const selected = (props.selected as number) ?? 0;
  const topText = options[selected] || '请选择';
  const dw = displayWidth(topText);
  const extra = dw - topText.length;
  const rp = w - 1 - extra;
  const result: string[] = [`┌ ${topText}${' '.repeat(rp - 4 - topText.length)} ▼┐${' '.repeat(w - 1 - rp)}`];
  for (let i = 1; i < h - 1; i++) {
    if (i <= options.length) {
      const item = options[i - 1];
      const marker = i - 1 === selected ? '▶' : ' ';
      const lineText = ` ${marker} ${item}`;
      const dw2 = displayWidth(lineText);
      const extra2 = dw2 - lineText.length;
      const rp2 = w - 1 - extra2;
      result.push(`│${lineText}${' '.repeat(rp2 - 1 - lineText.length)}│${' '.repeat(w - 1 - rp2)}`);
    } else {
      result.push(`│${' '.repeat(w - 2)}│`);
    }
  }
  result.push(`└${repeat('─', w - 2)}┘`);
  return result;
};
