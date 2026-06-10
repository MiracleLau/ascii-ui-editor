import type { Renderer } from '../../types/renderer';
import { repeat } from '../utils';

export const renderSwitch: Renderer = (props, w) => {
  const checked = (props.checked as boolean) ?? false;
  const onLabel = (props.onLabel as string) || '';
  const offLabel = (props.offLabel as string) || '';
  const label = checked ? onLabel : offLabel;
  const trackLen = Math.max(4, w - 1 - label.length);
  const inner = trackLen - 2;
  const thumbPos = checked ? inner - 1 : 1;
  return [`┌${repeat('─', thumbPos - 1)}█${repeat('─', inner - thumbPos)}┐ ${label}`];
};

