import { describe, it, expect } from 'vitest';
import { renderWindow } from '../../src/engine/renderers/window';
import { renderLabel } from '../../src/engine/renderers/label';
import { renderToAscii } from '../../src/engine/renderer';
import { ComponentType } from '../../src/types/component';
import { displayWidth } from '../../src/engine/utils';

describe('Alignment tests', () => {
  it('window all lines same char count', () => {
    const lines = renderWindow({ title: '测试', closable: true, resizable: true }, 40, 6);
    lines.forEach((line, i) => {
      expect(line.length, `line ${i} char count`).toBe(40);
    });
  });

  it('window lines all have same char count and border chars', () => {
    const lines = renderWindow({ title: '测试', closable: true, resizable: true }, 40, 6);
    lines.forEach((line, i) => {
      expect(line.length, `line ${i} char count`).toBe(40);
      expect(line[0], `line ${i} left edge`).toMatch(/[╔║╚]/);
    });
  });

  it('empty grid row has no extra content', () => {
    const result = renderToAscii([], 40, 10);
    const lines = result.split('\n');
    lines.forEach((line, i) => {
      expect(line.trim(), `empty row ${i} should be empty`).toBe('');
    });
  });

  it('single character on grid does not shift', () => {
    const items = [{
      id: 'l1', type: ComponentType.Label as any, x: 5, y: 3, width: 10, height: 1,
      zIndex: 1, parentId: null, locked: false, visible: true,
      props: { text: 'A', align: 'left' },
    }];
    const result = renderToAscii(items, 40, 10);
    const lines = result.split('\n');
    const row = lines[3];
    expect(row[5]).toBe('A');
  });

  it('window with title renders correctly on canvas', () => {
    const items = [{
      id: 'w1', type: ComponentType.Window as any, x: 5, y: 2, width: 40, height: 6,
      zIndex: 1, parentId: null, locked: false, visible: true,
      props: { title: '窗口标题', closable: true, resizable: true },
    }];
    const result = renderToAscii(items, 60, 20);
    const lines = result.split('\n');

    // Top border: ╔ at col 5
    expect(lines[2][5]).toBe('╔');
    // Bottom border: ╚ at col 5
    expect(lines[7][5]).toBe('╚');

    // Check all content lines have ║ at col 5
    for (let y = 3; y <= 6; y++) {
      expect(lines[y][5], `content line ${y} left border`).toBe('║');
    }

    // Display position of last non-space char should align for all rows
    let lastDisp = -1;
    for (let y = 2; y <= 7; y++) {
      let dw = 0;
      let lastNonSpace = -1;
      for (let c = 0; c < 50; c++) {
        const ch = lines[y][c];
        if (ch && ch !== ' ') lastNonSpace = c;
      }
      let disp = 0;
      for (let c = 0; c <= lastNonSpace; c++) {
        disp += displayWidth(lines[y][c]);
      }
      if (lastDisp < 0) lastDisp = disp;
      expect(disp, `row ${y} last non-space display col`).toBe(lastDisp);
    }
  });

  it('window with checkbox inside - all grid rows same left edge', () => {
    const items = [
      {
        id: 'w1', type: ComponentType.Window as any, x: 5, y: 2, width: 40, height: 6,
        zIndex: 1, parentId: null, locked: false, visible: true,
        props: { title: '菜单', closable: true, resizable: true },
      },
      {
        id: 'c1', type: ComponentType.Checkbox as any, x: 3, y: 2, width: 12, height: 1,
        zIndex: 2, parentId: 'w1', locked: false, visible: true,
        props: { checked: true, text: '选项' },
      },
    ];
    const result = renderToAscii(items, 60, 20);
    const lines = result.split('\n');

    for (let y = 3; y <= 6; y++) {
      expect(lines[y][5], `content line ${y} left border`).toBe('║');
    }
  });

  it('all renderers produce consistent character counts', () => {
    const testCases = [
      { type: ComponentType.Window as any, w: 30, h: 8, props: { title: '测试' } },
      { type: ComponentType.Button as any, w: 16, h: 3, props: { text: '确认' } },
      { type: ComponentType.Input as any, w: 20, h: 3, props: { value: '', placeholder: '输入...', type: 'text' } },
      { type: ComponentType.Table as any, w: 30, h: 6, props: { headers: ['A', 'B'], rows: [['1', '2']] } },
      { type: ComponentType.List as any, w: 20, h: 5, props: { items: ['项目1', '项目2'], selectedIndex: -1 } },
      { type: ComponentType.Dropdown as any, w: 20, h: 4, props: { options: ['选项1', '选项2'], selected: 0 } },
      { type: ComponentType.Card as any, w: 30, h: 6, props: { title: '卡片标题' } },
      { type: ComponentType.Modal as any, w: 30, h: 6, props: { title: '对话框' } },
      { type: ComponentType.Tabs as any, w: 30, h: 5, props: { items: ['标签1', '标签2'], activeIndex: 0 } },
      { type: ComponentType.Checkbox as any, w: 12, h: 1, props: { checked: true, text: '选项' } },
      { type: ComponentType.Switch as any, w: 14, h: 1, props: { checked: true, onLabel: '开', offLabel: '关' } },
      { type: ComponentType.Slider as any, w: 18, h: 1, props: { min: 0, max: 100, value: 50 } },
      { type: ComponentType.Progress as any, w: 20, h: 1, props: { value: 65, showLabel: true } },
      { type: ComponentType.Menu as any, w: 30, h: 1, props: { items: ['文件', '编辑'], activeIndex: 0 } },
      { type: ComponentType.StatusBar as any, w: 40, h: 1, props: { items: ['就绪', 'CPU: 0%'] } },
      { type: ComponentType.Badge as any, w: 8, h: 1, props: { text: '新' } },
    ];

    for (const { type, w, h, props } of testCases) {
      const items = [{
        id: 'test', type, x: 0, y: 0, width: w, height: h,
        zIndex: 1, parentId: null, locked: false, visible: true, props,
      }];
      const canvasW = Math.max(w + 4, 50);
      const result = renderToAscii(items, canvasW, Math.max(h + 4, 12));
      const lines = result.split('\n').slice(0, h);

      lines.forEach((line, i) => {
        expect(line.length, `${type}[${i}] char count`).toBeLessThanOrEqual(canvasW);
      });
    }
  });
});
