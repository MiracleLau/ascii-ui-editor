import type { CanvasItem } from '../types/component';
import { ComponentType } from '../types/component';
import type { Renderer } from '../types/renderer';
import {
  renderWindow,
  renderButton,
  renderLabel,
  renderDivider,
  renderIcon,
  renderInput,
  renderCheckbox,
  renderSwitch,
  renderSlider,
  renderDropdown,
  renderTable,
  renderList,
  renderProgress,
  renderMenu,
  renderTabs,
  renderStatusBar,
  renderBadge,
  renderCard,
  renderModal,
} from './renderers/index';

const rendererMap: Record<string, Renderer> = {
  [ComponentType.Window]: renderWindow,
  [ComponentType.Button]: renderButton,
  [ComponentType.Label]: renderLabel,
  [ComponentType.Divider]: renderDivider,
  [ComponentType.Icon]: renderIcon,
  [ComponentType.Input]: renderInput,
  [ComponentType.Checkbox]: renderCheckbox,
  [ComponentType.Switch]: renderSwitch,
  [ComponentType.Slider]: renderSlider,
  [ComponentType.Dropdown]: renderDropdown,
  [ComponentType.Table]: renderTable,
  [ComponentType.List]: renderList,
  [ComponentType.Progress]: renderProgress,
  [ComponentType.Menu]: renderMenu,
  [ComponentType.Tabs]: renderTabs,
  [ComponentType.StatusBar]: renderStatusBar,
  [ComponentType.Badge]: renderBadge,
  [ComponentType.Card]: renderCard,
  [ComponentType.Modal]: renderModal,
};

function renderComponent(item: CanvasItem): string[] {
  const renderer = rendererMap[item.type];
  if (!renderer) return [];
  const lines = renderer(item.props, item.width, item.height);
  const w = item.width;
  return lines.map(line => {
    // Pad to exactly w CHARACTERS so all lines have consistent grid width
    if (line.length < w) return line + ' '.repeat(w - line.length);
    if (line.length > w) return line.slice(0, w);
    return line;
  });
}

function writeToGrid(
  grid: string[][],
  item: CanvasItem,
  lines: string[],
  canvasW: number,
  canvasH: number,
) {
  for (let ly = 0; ly < lines.length; ly++) {
    for (let lx = 0; lx < lines[ly].length; lx++) {
      const gx = item.x + lx;
      const gy = item.y + ly;
      if (gy >= 0 && gy < canvasH && gx >= 0 && gx < canvasW) {
        const ch = lines[ly][lx];
        if (ch !== '\0') grid[gy][gx] = ch;
      }
    }
  }
}

export function renderToAscii(items: CanvasItem[], canvasW: number, canvasH: number): string {
  const grid: string[][] = Array.from({ length: canvasH }, () =>
    Array(canvasW).fill(' ')
  );

  const sorted = [...items].filter(i => i.visible).sort((a, b) => a.zIndex - b.zIndex);

  for (const item of sorted) {
    if (!item.parentId) {
      const lines = renderComponent(item);
      writeToGrid(grid, item, lines, canvasW, canvasH);
    }
  }

  for (const item of sorted) {
    if (item.parentId) {
      const parent = items.find(i => i.id === item.parentId);
      if (parent) {
        const adjustedItem = { ...item };
        adjustedItem.x = parent.x + item.x;
        adjustedItem.y = parent.y + item.y;
        adjustedItem.width = Math.min(item.width, parent.width - item.x);
        adjustedItem.height = Math.min(item.height, parent.height - item.y);
        const lines = renderComponent(adjustedItem);
        writeToGrid(grid, adjustedItem, lines, canvasW, canvasH);
      }
    }
  }

  return grid.map(row => row.join('')).join('\n');
}
