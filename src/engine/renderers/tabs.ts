import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderTabs: Renderer = (props, w, h) => {
  const items = (props.items as string[]) || [];
  const activeIndex = (props.activeIndex as number) ?? 0;
  const result: string[] = [];
  let tabLine = '';
  let tabDw = 0;
  for (let i = 0; i < items.length; i++) {
    const label = ` ${items[i]} `;
    const labelDw = displayWidth(label);
    if (i === activeIndex) {
      const border = `┌${repeat('─', labelDw)}┐`;
      if (tabDw + displayWidth(border) > w) break;
      tabLine += border;
      tabDw += displayWidth(border);
    } else {
      if (tabDw + labelDw > w) break;
      tabLine += label;
      tabDw += labelDw;
    }
  }
  result.push(tabLine + ' '.repeat(Math.max(0, w - displayWidth(tabLine))));
  for (let i = 1; i < h - 1; i++) {
    result.push(`║${' '.repeat(w - 2)}║`);
  }
  result.push(`╚${repeat('═', w - 2)}╝`);
  return result;
};
