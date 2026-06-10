export const ComponentType = {
  Window: 'window',
  Button: 'button',
  Input: 'input',
  Label: 'label',
  Progress: 'progress',
  Table: 'table',
  List: 'list',
  Menu: 'menu',
  Divider: 'divider',
  StatusBar: 'statusbar',
  Checkbox: 'checkbox',
  Tabs: 'tabs',
  Badge: 'badge',
  Icon: 'icon',
  Card: 'card',
  Modal: 'modal',
  Switch: 'switch',
  Slider: 'slider',
  Dropdown: 'dropdown',
} as const;

export type ComponentType = (typeof ComponentType)[keyof typeof ComponentType];

export interface CanvasItem {
  id: string;
  type: ComponentType;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  parentId: string | null;
  locked: boolean;
  visible: boolean;
  props: Record<string, any>;
}

export interface ComponentPropSchema {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'select' | 'color';
  default: any;
  options?: { label: string; value: any }[];
  min?: number;
  max?: number;
}

export interface ComponentTemplate {
  type: ComponentType;
  label: string;
  icon: string;
  category: 'basic' | 'input' | 'data' | 'navigation' | 'container';
  defaultProps: Record<string, any>;
  defaultWidth: number;
  defaultHeight: number;
  propSchema: ComponentPropSchema[];
}
