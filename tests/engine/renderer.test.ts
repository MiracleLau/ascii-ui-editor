import { describe, it, expect } from 'vitest';
import { renderButton } from '../../src/engine/renderers/button';
import { renderWindow } from '../../src/engine/renderers/window';
import { renderTable } from '../../src/engine/renderers/table';
import { renderLabel } from '../../src/engine/renderers/label';
import { renderProgress } from '../../src/engine/renderers/progress';
import { renderDivider } from '../../src/engine/renderers/divider';
import { renderCheckbox } from '../../src/engine/renderers/checkbox';
import { renderInput } from '../../src/engine/renderers/input';
import { renderToAscii } from '../../src/engine/renderer';
import { ComponentType } from '../../src/types/component';
import { displayWidth } from '../../src/engine/utils';

describe('Button renderer', () => {
  it('renders a simple button', () => {
    const result = renderButton({ text: '确定' }, 12, 3);
    expect(result[0]).toBe('┌──────────┐');
    expect(result[2]).toBe('└──────────┘');
    expect(result[1].length).toBe(12);
    // Right │ at display column 11 (w-1), with CJK extra=2
    expect(result[1]).toContain('确定');
    expect(result[1][9]).toBe('│');
  });

  it('centers text', () => {
    const result = renderButton({ text: '确认删除' }, 14, 3);
    expect(result[1].length).toBe(14);
    expect(result[1]).toContain('确认删除');
  });
});

describe('Window renderer', () => {
  it('renders window with title', () => {
    const result = renderWindow({ title: '系统监控' }, 20, 5);
    expect(result[0]).toBe('╔══════════════════╗');
    expect(result[result.length - 1]).toBe('╚══════════════════╝');
    expect(result[1]).toContain('系统监控');
    // All lines same char count
    result.forEach((line, i) => {
      expect(line.length, `window line ${i} char count`).toBe(20);
    });
    // Check right border positions
    expect(result[0][19]).toBe('╗');
    // Title line: right ║ at earlier position due to CJK
    expect(result[1]).toContain('║');
  });
});

describe('Table renderer', () => {
  it('renders table with headers and rows', () => {
    const result = renderTable({ headers: ['A', 'B'], rows: [['1', '2']] }, 14, 5);
    expect(result[0]).toContain('┌');
    expect(result[0]).toContain('┬');
    expect(result[2]).toContain('├');
    expect(result[2]).toContain('┼');
    expect(result[result.length - 1]).toContain('┴');
  });
});

describe('Label renderer', () => {
  it('renders left-aligned text', () => {
    const result = renderLabel({ text: '用户名:', align: 'left' }, 10);
    expect(displayWidth(result[0])).toBe(10);
    expect(result[0].includes('用户名:')).toBe(true);
  });

  it('renders center-aligned text', () => {
    const result = renderLabel({ text: '标题', align: 'center' }, 10);
    expect(displayWidth(result[0])).toBe(10);
    expect(result[0].includes('标题')).toBe(true);
  });

  it('renders right-aligned text', () => {
    const result = renderLabel({ text: '结束', align: 'right' }, 8);
    expect(displayWidth(result[0])).toBe(8);
    expect(result[0].includes('结束')).toBe(true);
  });
});

describe('Progress renderer', () => {
  it('renders progress bar with label', () => {
    const result = renderProgress({ value: 65, showLabel: true }, 12);
    expect(result[0]).toContain('%');
    expect(result[0].length).toBe(12);
  });
});

describe('Divider renderer', () => {
  it('renders single line divider', () => {
    const result = renderDivider({ style: 'single' }, 10);
    expect(result[0]).toBe('──────────');
  });

  it('renders double line divider', () => {
    const result = renderDivider({ style: 'double' }, 10);
    expect(result[0]).toBe('══════════');
  });
});

describe('Checkbox renderer', () => {
  it('renders checked checkbox', () => {
    const result = renderCheckbox({ checked: true, text: '记住密码' }, 10);
    expect(displayWidth(result[0])).toBe(10);
    expect(result[0]).toContain('☑');
  });

  it('renders unchecked checkbox', () => {
    const result = renderCheckbox({ checked: false, text: '同意' }, 8);
    expect(displayWidth(result[0])).toBe(8);
    expect(result[0]).toContain('☐');
  });
});

describe('Input renderer', () => {
  it('renders input with placeholder', () => {
    const result = renderInput({ value: '', placeholder: '输入文本...', type: 'text' }, 18, 3);
    expect(result[0]).toBe('┌────────────────┐');
    expect(result[2]).toBe('└────────────────┘');
    result.forEach((line, i) => {
      expect(line.length, `input line ${i} char count`).toBe(18);
    });
  });
});

describe('renderToAscii pipeline', () => {
  it('renders multiple items on canvas', () => {
    const items = [
      {
        id: '1', type: ComponentType.Label as any, x: 2, y: 2, width: 10, height: 1,
        zIndex: 1, parentId: null, locked: false, visible: true,
        props: { text: 'Hello', align: 'left' },
      },
      {
        id: '2', type: ComponentType.Label as any, x: 2, y: 4, width: 10, height: 1,
        zIndex: 2, parentId: null, locked: false, visible: true,
        props: { text: 'World', align: 'left' },
      },
    ];
    const result = renderToAscii(items, 20, 10);
    const lines = result.split('\n');
    expect(lines[2].trim()).toBe('Hello');
    expect(lines[4].trim()).toBe('World');
  });

  it('hides invisible items', () => {
    const items = [
      {
        id: '1', type: ComponentType.Label as any, x: 2, y: 2, width: 10, height: 1,
        zIndex: 1, parentId: null, locked: false, visible: false,
        props: { text: 'Hidden', align: 'left' },
      },
    ];
    const result = renderToAscii(items, 20, 10);
    expect(result.split('\n')[2].trim()).toBe('');
  });
});
