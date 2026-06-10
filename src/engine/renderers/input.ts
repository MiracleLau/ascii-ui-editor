import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderInput: Renderer = (props, w, h) => {
  const value = (props.value as string) || '';
  const placeholder = (props.placeholder as string) || '';
  const isPassword = (props.type as string) === 'password';
  const display = isPassword ? '•'.repeat(value.length) : value;
  const text = display || placeholder;
  const dw = displayWidth(text);
  const extra = dw - text.length;
  const rp = w - 1 - extra;
  const maxTextDw = w - 4;
  const result: string[] = [`┌${repeat('─', w - 2)}┐`];
  const innerH = h - 2;

  let visibleText = text;
  if (dw > maxTextDw) {
    let vdw = 0;
    visibleText = '';
    for (const ch of text) {
      const cw = displayWidth(ch);
      if (vdw + cw > maxTextDw) break;
      visibleText += ch;
      vdw += cw;
    }
  }

  for (let i = 0; i < innerH; i++) {
    if (i === Math.floor(innerH / 2)) {
      result.push(`│ ${visibleText}${' '.repeat(rp - 2 - visibleText.length)}│${' '.repeat(w - 1 - rp)}`);
    } else {
      result.push(`│${' '.repeat(w - 2)}│`);
    }
  }
  result.push(`└${repeat('─', w - 2)}┘`);
  return result;
};
