import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderCard: Renderer = (props, w, h) => {
  const title = (props.title as string) || '';
  const result: string[] = [`╭${repeat('─', w - 2)}╮`];
  if (title) {
    const dw = displayWidth(title);
    const extra = dw - title.length;
    const rp = w - 1 - extra;
    result.push(`│ ${title}${' '.repeat(rp - 3 - title.length)}│${' '.repeat(w - 1 - rp)}`);
    result.push(`├${repeat('─', w - 2)}┤`);
  }
  for (let i = result.length; i < h - 1; i++) {
    result.push(`│${' '.repeat(w - 2)}│`);
  }
  result.push(`╰${repeat('─', w - 2)}╯`);
  return result;
};
