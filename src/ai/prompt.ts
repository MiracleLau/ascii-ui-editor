const COMPONENT_SCHEMA = [
  { type: 'window', label: '窗口', props: { title: 'string', closable: 'boolean', resizable: 'boolean' }, defaultW: 40, defaultH: 12 },
  { type: 'card', label: '卡片', props: { title: 'string', variant: 'default|elevated' }, defaultW: 30, defaultH: 8 },
  { type: 'modal', label: '对话框', props: { title: 'string', closable: 'boolean', size: 'small|medium|large' }, defaultW: 40, defaultH: 12 },
  { type: 'button', label: '按钮', props: { text: 'string', variant: 'primary|danger|ghost', disabled: 'boolean' }, defaultW: 14, defaultH: 3 },
  { type: 'label', label: '标签', props: { text: 'string', align: 'left|center|right' }, defaultW: 16, defaultH: 1 },
  { type: 'input', label: '输入框', props: { value: 'string', placeholder: 'string', type: 'text|password' }, defaultW: 24, defaultH: 3 },
  { type: 'checkbox', label: '复选框', props: { checked: 'boolean', text: 'string' }, defaultW: 12, defaultH: 1 },
  { type: 'switch', label: '开关', props: { checked: 'boolean', onLabel: 'string', offLabel: 'string' }, defaultW: 14, defaultH: 1 },
  { type: 'slider', label: '滑块', props: { min: 'number', max: 'number', value: 'number' }, defaultW: 18, defaultH: 1 },
  { type: 'dropdown', label: '下拉框', props: { options: 'string[]', selected: 'number' }, defaultW: 18, defaultH: 3 },
  { type: 'table', label: '表格', props: { headers: 'string[]', rows: 'string[][]' }, defaultW: 30, defaultH: 6 },
  { type: 'list', label: '列表', props: { items: 'string[]', selectedIndex: 'number' }, defaultW: 20, defaultH: 5 },
  { type: 'progress', label: '进度条', props: { value: 'number 0-100', showLabel: 'boolean' }, defaultW: 20, defaultH: 1 },
  { type: 'menu', label: '菜单', props: { items: 'string[]', activeIndex: 'number' }, defaultW: 30, defaultH: 1 },
  { type: 'tabs', label: '标签页', props: { items: 'string[]', activeIndex: 'number' }, defaultW: 30, defaultH: 6 },
  { type: 'statusbar', label: '状态栏', props: { items: 'string[]' }, defaultW: 40, defaultH: 1 },
  { type: 'divider', label: '分割线', props: { style: 'single|double|dashed' }, defaultW: 20, defaultH: 1 },
  { type: 'badge', label: '徽标', props: { text: 'string', variant: 'default|success|danger' }, defaultW: 6, defaultH: 1 },
  { type: 'icon', label: '图标', props: { type: 'star|dot|box|arrow' }, defaultW: 2, defaultH: 1 },
];

export function buildSystemPrompt(canvasW: number, canvasH: number): string {
  return `你是一个 UI 布局设计师。根据用户的描述，生成 ASCII UI 编辑器的组件布局。

## 可用组件

${COMPONENT_SCHEMA.map(c =>
  `- ${c.label} (${c.type}): 默认尺寸 ${c.defaultW}×${c.defaultH}，属性: ${JSON.stringify(c.props)}`
).join('\n')}

## 容器组件
window, card, modal, tabs 是容器组件，可以放入其他组件。子组件的坐标相对于容器左上角。

## 输出要求
返回一个 JSON 数组，每个元素描述一个组件：
{
  "type": "组件类型名",
  "x": 水平坐标,
  "y": 垂直坐标,
  "width": 宽度,
  "height": 高度,
  "props": { 该组件的属性 }
}

## 规则
1. 画布尺寸 ${canvasW}×${canvasH} 字符
2. 坐标从 0 开始，组件不能超出画布边界
3. 组件之间留 1-2 字符间距
4. 使用中文文本（如果用户用中文描述）
5. 容器内的子组件用 parentId 关联，坐标相对容器
6. 仅返回 JSON 数组，不要 markdown 包裹
7. 如果描述不清，做出合理的设计决策

## 示例
用户说"一个登录页"
[
  { "type": "window", "x": 15, "y": 8, "width": 50, "height": 24, "props": { "title": "登录" } },
  { "type": "label", "x": 20, "y": 12, "width": 8, "height": 1, "props": { "text": "用户名:", "align": "left" } },
  { "type": "input", "x": 30, "y": 11, "width": 24, "height": 3, "props": { "value": "", "placeholder": "请输入用户名", "type": "text" } },
  { "type": "label", "x": 20, "y": 16, "width": 8, "height": 1, "props": { "text": "密  码:", "align": "left" } },
  { "type": "input", "x": 30, "y": 15, "width": 24, "height": 3, "props": { "value": "", "placeholder": "请输入密码", "type": "password" } },
  { "type": "button", "x": 30, "y": 21, "width": 14, "height": 3, "props": { "text": "登录", "variant": "primary" } }
]`;
}

export { COMPONENT_SCHEMA };
