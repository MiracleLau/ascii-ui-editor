import type { Renderer } from '../../types/renderer';
import { repeat, displayWidth } from '../utils';

export const renderTable: Renderer = (props, w, h) => {
  const headers = (props.headers as string[]) || [];
  const rows = (props.rows as string[][]) || [];
  const colCount = headers.length || 1;
  const colW = Math.max(1, Math.floor((w - colCount - 1) / colCount));

  const trunc = (s: string) => {
    let result = '';
    let dw = 0;
    for (const ch of s) {
      const cw = displayWidth(ch);
      if (dw + cw > colW) break;
      result += ch;
      dw += cw;
    }
    return result + ' '.repeat(colW - dw);
  };

  // Build border lines for correct symbols
  const hSep = (left: string, mid: string, right: string) =>
    left + headers.map(() => repeat('─', colW)).join(mid) + right;

  const result: string[] = [
    hSep('┌', '┬', '┐'),
    `│${headers.map(h => trunc(h)).join('│')}│`,
    hSep('├', '┼', '┤'),
  ];
  for (const row of rows.slice(0, Math.max(0, h - 4))) {
    result.push(`│${row.slice(0, colCount).map(c => trunc(c)).join('│')}│`);
  }
  for (let i = result.length; i < h - 1; i++) {
    result.push(`│${headers.map(() => ' '.repeat(colW)).join('│')}│`);
  }
  result.push(hSep('└', '┴', '┘'));
  return result;
};
