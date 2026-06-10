import type { Renderer } from '../../types/renderer';
import { displayWidth } from '../utils';

export const renderMenu: Renderer = (props, w) => {
  const items = (props.items as string[]) || [];
  const activeIndex = (props.activeIndex as number) ?? 0;
  const sep = ' │ ';
  const parts = items.map((item, i) => (i === activeIndex ? `█${item}` : item));
  const content = parts.join(sep);
  const dw = displayWidth(content);
  const extra = dw - content.length;
  const rp = w - 1 - extra;
  const pad = rp - 3 - content.length;
  return [`┌ ${content}${' '.repeat(Math.max(0, pad))} ┐${' '.repeat(Math.max(0, w - 1 - rp))}`];
};
