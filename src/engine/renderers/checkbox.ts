import type { Renderer } from '../../types/renderer';
import { displayWidth } from '../utils';

export const renderCheckbox: Renderer = (props, w) => {
  const checked = (props.checked as boolean) ?? false;
  const text = (props.text as string) || '';
  const prefix = checked ? '☑' : '☐';
  const content = `${prefix} ${text}`;
  const dw = displayWidth(content);
  return dw >= w ? [content.slice(0, w)] : [content + ' '.repeat(w - dw)];
};
