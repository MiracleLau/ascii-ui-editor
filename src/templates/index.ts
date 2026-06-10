import { ComponentType } from '../types/component';
import type { ComponentTemplate } from '../types/component';

export const componentTemplates: ComponentTemplate[] = [
  {
    type: ComponentType.Window, label: 'Window', icon: '▣', category: 'container',
    defaultProps: { title: 'Window Title', closable: true, resizable: true },
    defaultWidth: 40, defaultHeight: 12,
    propSchema: [
      { key: 'title', label: 'Title', type: 'string', default: 'Window Title' },
      { key: 'closable', label: 'Closable', type: 'boolean', default: true },
      { key: 'resizable', label: 'Resizable', type: 'boolean', default: true },
    ],
  },
  {
    type: ComponentType.Card, label: 'Card', icon: '▢', category: 'container',
    defaultProps: { title: 'Card Title', variant: 'default' },
    defaultWidth: 30, defaultHeight: 8,
    propSchema: [
      { key: 'title', label: 'Title', type: 'string', default: 'Card Title' },
      { key: 'variant', label: 'Variant', type: 'select', default: 'default', options: [
        { label: 'Default', value: 'default' }, { label: 'Elevated', value: 'elevated' },
      ]},
    ],
  },
  {
    type: ComponentType.Modal, label: 'Modal', icon: '▦', category: 'container',
    defaultProps: { title: 'Dialog', closable: true, size: 'medium' },
    defaultWidth: 40, defaultHeight: 12,
    propSchema: [
      { key: 'title', label: 'Title', type: 'string', default: 'Dialog' },
      { key: 'closable', label: 'Closable', type: 'boolean', default: true },
      { key: 'size', label: 'Size', type: 'select', default: 'medium', options: [
        { label: 'Small', value: 'small' }, { label: 'Medium', value: 'medium' }, { label: 'Large', value: 'large' },
      ]},
    ],
  },
  {
    type: ComponentType.Button, label: 'Button', icon: '▤', category: 'basic',
    defaultProps: { text: 'OK', variant: 'primary', disabled: false },
    defaultWidth: 14, defaultHeight: 3,
    propSchema: [
      { key: 'text', label: 'Text', type: 'string', default: 'OK' },
      { key: 'variant', label: 'Variant', type: 'select', default: 'primary', options: [
        { label: 'Primary', value: 'primary' }, { label: 'Danger', value: 'danger' }, { label: 'Ghost', value: 'ghost' },
      ]},
      { key: 'disabled', label: 'Disabled', type: 'boolean', default: false },
    ],
  },
  {
    type: ComponentType.Label, label: 'Label', icon: '▸', category: 'basic',
    defaultProps: { text: 'Label Text', align: 'left' },
    defaultWidth: 16, defaultHeight: 1,
    propSchema: [
      { key: 'text', label: 'Text', type: 'string', default: 'Label Text' },
      { key: 'align', label: 'Align', type: 'select', default: 'left', options: [
        { label: 'Left', value: 'left' }, { label: 'Center', value: 'center' }, { label: 'Right', value: 'right' },
      ]},
    ],
  },
  {
    type: ComponentType.Divider, label: 'Divider', icon: '─', category: 'basic',
    defaultProps: { style: 'single' },
    defaultWidth: 20, defaultHeight: 1,
    propSchema: [
      { key: 'style', label: 'Style', type: 'select', default: 'single', options: [
        { label: 'Single', value: 'single' }, { label: 'Double', value: 'double' }, { label: 'Dashed', value: 'dashed' },
      ]},
    ],
  },
  {
    type: ComponentType.Icon, label: 'Icon', icon: '◆', category: 'basic',
    defaultProps: { type: 'star' },
    defaultWidth: 2, defaultHeight: 1,
    propSchema: [
      { key: 'type', label: 'Type', type: 'select', default: 'star', options: [
        { label: 'Star', value: 'star' }, { label: 'Dot', value: 'dot' }, { label: 'Box', value: 'box' }, { label: 'Arrow', value: 'arrow' },
      ]},
    ],
  },
  {
    type: ComponentType.Badge, label: 'Badge', icon: '●', category: 'basic',
    defaultProps: { text: 'New', variant: 'default' },
    defaultWidth: 6, defaultHeight: 1,
    propSchema: [
      { key: 'text', label: 'Text', type: 'string', default: 'New' },
      { key: 'variant', label: 'Variant', type: 'select', default: 'default', options: [
        { label: 'Default', value: 'default' }, { label: 'Success', value: 'success' }, { label: 'Danger', value: 'danger' },
      ]},
    ],
  },
  {
    type: ComponentType.Input, label: 'Input', icon: '✎', category: 'input',
    defaultProps: { value: '', placeholder: 'Enter text...', type: 'text' },
    defaultWidth: 24, defaultHeight: 3,
    propSchema: [
      { key: 'value', label: 'Value', type: 'string', default: '' },
      { key: 'placeholder', label: 'Placeholder', type: 'string', default: 'Enter text...' },
      { key: 'type', label: 'Type', type: 'select', default: 'text', options: [
        { label: 'Text', value: 'text' }, { label: 'Password', value: 'password' },
      ]},
    ],
  },
  {
    type: ComponentType.Checkbox, label: 'Checkbox', icon: '☑', category: 'input',
    defaultProps: { checked: true, text: 'Option' },
    defaultWidth: 12, defaultHeight: 1,
    propSchema: [
      { key: 'checked', label: 'Checked', type: 'boolean', default: true },
      { key: 'text', label: 'Text', type: 'string', default: 'Option' },
    ],
  },
  {
    type: ComponentType.Switch, label: 'Switch', icon: '◐', category: 'input',
    defaultProps: { checked: true, onLabel: 'On', offLabel: 'Off' },
    defaultWidth: 14, defaultHeight: 1,
    propSchema: [
      { key: 'checked', label: 'Checked', type: 'boolean', default: true },
      { key: 'onLabel', label: 'On Label', type: 'string', default: 'On' },
      { key: 'offLabel', label: 'Off Label', type: 'string', default: 'Off' },
    ],
  },
  {
    type: ComponentType.Slider, label: 'Slider', icon: '═', category: 'input',
    defaultProps: { min: 0, max: 100, value: 50, orientation: 'horizontal' },
    defaultWidth: 18, defaultHeight: 5,
    propSchema: [
      { key: 'min', label: 'Min', type: 'number', default: 0 },
      { key: 'max', label: 'Max', type: 'number', default: 100 },
      { key: 'value', label: 'Value', type: 'number', default: 50 },
      { key: 'orientation', label: 'Orientation', type: 'select', default: 'horizontal', options: [
        { label: 'Horizontal', value: 'horizontal' }, { label: 'Vertical', value: 'vertical' },
      ]},
    ],
  },
  {
    type: ComponentType.Dropdown, label: 'Dropdown', icon: '▼', category: 'input',
    defaultProps: { options: ['Option 1', 'Option 2', 'Option 3'], selected: 0 },
    defaultWidth: 18, defaultHeight: 3,
    propSchema: [
      { key: 'options', label: 'Options', type: 'array', default: ['Option 1', 'Option 2', 'Option 3'] },
      { key: 'selected', label: 'Selected', type: 'number', default: 0, min: 0 },
    ],
  },
  {
    type: ComponentType.Table, label: 'Table', icon: '⊞', category: 'data',
    defaultProps: { headers: ['Col A', 'Col B', 'Col C'], rows: [['A1', 'B1', 'C1'], ['A2', 'B2', 'C2']] },
    defaultWidth: 30, defaultHeight: 6,
    propSchema: [
      { key: 'headers', label: 'Headers', type: 'array', default: ['Col A', 'Col B'] },
      { key: 'rows', label: 'Rows', type: 'array', default: [['A1', 'B1'], ['A2', 'B2']] },
    ],
  },
  {
    type: ComponentType.List, label: 'List', icon: '☰', category: 'data',
    defaultProps: { items: ['Item 1', 'Item 2', 'Item 3'], selectedIndex: -1 },
    defaultWidth: 20, defaultHeight: 5,
    propSchema: [
      { key: 'items', label: 'Items', type: 'array', default: ['Item 1', 'Item 2', 'Item 3'] },
      { key: 'selectedIndex', label: 'Selected', type: 'number', default: -1, min: -1 },
    ],
  },
  {
    type: ComponentType.Progress, label: 'Progress', icon: '▤', category: 'data',
    defaultProps: { value: 65, showLabel: true },
    defaultWidth: 20, defaultHeight: 1,
    propSchema: [
      { key: 'value', label: 'Value', type: 'number', default: 65, min: 0, max: 100 },
      { key: 'showLabel', label: 'Show Label', type: 'boolean', default: true },
    ],
  },
  {
    type: ComponentType.Menu, label: 'Menu', icon: '≡', category: 'navigation',
    defaultProps: { items: ['File', 'Edit', 'View'], activeIndex: 0 },
    defaultWidth: 30, defaultHeight: 1,
    propSchema: [
      { key: 'items', label: 'Items', type: 'array', default: ['File', 'Edit', 'View'] },
      { key: 'activeIndex', label: 'Active', type: 'number', default: 0, min: 0 },
    ],
  },
  {
    type: ComponentType.Tabs, label: 'Tabs', icon: '☷', category: 'navigation',
    defaultProps: { items: ['Tab 1', 'Tab 2', 'Tab 3'], activeIndex: 0 },
    defaultWidth: 30, defaultHeight: 6,
    propSchema: [
      { key: 'items', label: 'Items', type: 'array', default: ['Tab 1', 'Tab 2', 'Tab 3'] },
      { key: 'activeIndex', label: 'Active', type: 'number', default: 0, min: 0 },
    ],
  },
  {
    type: ComponentType.StatusBar, label: 'Status Bar', icon: '▓', category: 'navigation',
    defaultProps: { items: ['Ready', 'CPU: 0%', 'MEM: 50%'] },
    defaultWidth: 40, defaultHeight: 1,
    propSchema: [
      { key: 'items', label: 'Items', type: 'array', default: ['Ready', 'CPU: 0%'] },
    ],
  },
];

export const templateMap = new Map(componentTemplates.map(t => [t.type, t]));
