import type { Renderer } from '../../types/renderer';
import { repeat } from '../utils';

export const renderDivider: Renderer = (props, w) => {
  const style = (props.style as string) || 'single';
  const ch = style === 'double' ? '═' : style === 'dashed' ? '┄' : '─';
  return [repeat(ch, w)];
};
