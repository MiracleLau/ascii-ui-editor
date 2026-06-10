import type { Renderer } from '../../types/renderer';
import { displayWidth } from '../utils';

export const renderStatusBar: Renderer = (props, w) => {
  const items = (props.items as string[]) || [];
  const sep = ' │ ';
  const content = items.join(sep);
  const dw = displayWidth(content);
  const extra = dw - content.length;
  const rp = w - 1 - extra;
  const pad = rp - 3 - content.length;
  return [`┌ ${content}${' '.repeat(Math.max(0, pad))} ┐${' '.repeat(Math.max(0, w - 1 - rp))}`];
};
