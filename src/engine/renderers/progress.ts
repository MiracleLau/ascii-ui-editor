import type { Renderer } from '../../types/renderer';
import { repeat } from '../utils';

export const renderProgress: Renderer = (props, w) => {
  const value = (props.value as number) ?? 0;
  const showLabel = (props.showLabel as boolean) ?? true;
  const label = showLabel ? ` ${value}%` : '';
  const barW = w - label.length;
  const filled = Math.round((value / 100) * barW);
  return [`${repeat('█', filled)}${repeat('░', barW - filled)}${label}`];
};
