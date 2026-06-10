import type { CanvasItem } from '../types/component';
import { ComponentType } from '../types/component';

function item(type: ComponentType, x: number, y: number, w: number, h: number, props: Record<string, any>): CanvasItem {
  return {
    id: crypto.randomUUID(), type, x, y, width: w, height: h,
    zIndex: 0, parentId: null, locked: false, visible: true, props,
  };
}

export const presets: { name: string; description: string; build: () => CanvasItem[] }[] = [
  {
    name: 'Login',
    description: 'Username/password inputs + login button',
    build: () => {
      const w = item(ComponentType.Window, 20, 5, 40, 18, { title: 'Login' });
      const t1 = item(ComponentType.Label, 3, 3, 8, 1, { text: 'Username:', align: 'left' });
      const t2 = item(ComponentType.Label, 3, 7, 8, 1, { text: 'Password:', align: 'left' });
      const inp1 = item(ComponentType.Input, 13, 2, 22, 3, { value: '', placeholder: 'Enter username', type: 'text' });
      const inp2 = item(ComponentType.Input, 13, 6, 22, 3, { value: '', placeholder: 'Enter password', type: 'password' });
      const btn = item(ComponentType.Button, 13, 11, 14, 3, { text: 'Login', variant: 'primary', disabled: false });
      return [w, t1, t2, inp1, inp2, btn];
    },
  },
  {
    name: 'Dashboard',
    description: 'System monitoring dashboard',
    build: () => {
      const win = item(ComponentType.Window, 5, 2, 70, 36, { title: 'System Monitor' });
      const menu = item(ComponentType.Menu, 6, 3, 30, 1, { items: ['Overview', 'CPU', 'Memory', 'Disk'], activeIndex: 0 });
      const cpuCard = item(ComponentType.Card, 7, 6, 28, 10, { title: 'CPU', variant: 'default' });
      const memCard = item(ComponentType.Card, 38, 6, 28, 10, { title: 'Memory', variant: 'default' });
      const cpuProg = item(ComponentType.Progress, 8, 10, 26, 1, { value: 45, showLabel: true });
      const memProg = item(ComponentType.Progress, 39, 10, 26, 1, { value: 72, showLabel: true });
      const status = item(ComponentType.StatusBar, 6, 32, 66, 1, { items: ['Running', 'CPU: 45%', 'MEM: 72%', 'Uptime: 12h'] });
      return [win, menu, cpuCard, memCard, cpuProg, memProg, status];
    },
  },
  {
    name: 'Dialog',
    description: 'Confirmation dialog',
    build: () => {
      const mod = item(ComponentType.Modal, 15, 8, 50, 16, { title: 'Confirm Action', closable: true, size: 'medium' });
      const msg = item(ComponentType.Label, 5, 4, 40, 2, { text: 'Are you sure? This action cannot be undone.', align: 'center' });
      const btn1 = item(ComponentType.Button, 10, 9, 12, 3, { text: 'Cancel', variant: 'ghost', disabled: false });
      const btn2 = item(ComponentType.Button, 28, 9, 12, 3, { text: 'Confirm', variant: 'primary', disabled: false });
      return [mod, msg, btn1, btn2];
    },
  },
  {
    name: 'Data Table',
    description: 'Data table with search',
    build: () => {
      const win = item(ComponentType.Window, 5, 2, 70, 36, { title: 'User Management' });
      const searchInp = item(ComponentType.Input, 7, 3, 28, 3, { value: '', placeholder: 'Search users...', type: 'text' });
      const addBtn = item(ComponentType.Button, 52, 3, 14, 3, { text: 'Add User', variant: 'primary', disabled: false });
      const table = item(ComponentType.Table, 6, 8, 66, 14, {
        headers: ['Name', 'Email', 'Role', 'Status'],
        rows: [
          ['Zhang San', 'zhang@ex.com', 'Admin', 'Online'],
          ['Li Si', 'li@ex.com', 'Editor', 'Offline'],
          ['Wang Wu', 'wang@ex.com', 'Viewer', 'Online'],
          ['Zhao Liu', 'zhao@ex.com', 'Editor', 'Online'],
        ],
      });
      const status = item(ComponentType.StatusBar, 6, 32, 66, 1, { items: ['4 records', 'Page 1/1'] });
      return [win, searchInp, addBtn, table, status];
    },
  },
];
