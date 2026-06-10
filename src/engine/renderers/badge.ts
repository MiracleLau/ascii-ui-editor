import type { Renderer } from '../../types/renderer';
import { displayWidth } from '../utils';

export const renderBadge: Renderer = (props, w) => {
  const text = (props.text as string) || '';
  const content = `● ${text} ●`;
  const dw = displayWidth(content);
  return dw >= w ? [content.slice(0, w)] : [content + ' '.repeat(w - dw)];
};
