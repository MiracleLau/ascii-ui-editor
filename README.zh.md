# ASCII UI Editor

拖拽式 UI 布局编辑器，生成 Unicode 方框字符 ASCII 输出。专为 AI 开发者设计，让 LLM 无需视觉模型即可直接"读懂" UI 结构。

## 功能

- 19 种 UI 组件（窗口、按钮、输入框、表格、标签页等）
- 拖拽组件到画布
- 组件嵌套（容器）
- 多选、对齐、图层管理
- 实时 ASCII 预览，一键复制
- 导出 Markdown / JSON
- AI 布局生成（描述 / 截图 / 代码）
- 中英文切换
- 暗色/亮色主题

## 截图

![ASCII UI Editor](images/main.jpg)

## 快速开始

```bash
# 安装依赖
bun install

# 启动开发服务器
bun run dev

# 构建生产版本
bun run build

# 预览构建版本
bun run preview
```

## 项目结构

```
src/
├── components/   # React UI 组件
│   ├── layout/   # 工具栏、布局、图层
│   ├── palette/  # 组件库面板
│   ├── canvas/   # 画布、拖拽
│   ├── properties/ # 属性编辑器
│   └── output/   # ASCII 预览
├── engine/       # ASCII 渲染引擎
│   ├── renderers/ # 19 个组件渲染器
│   └── renderer.ts # 渲染管线
├── store/        # Zustand 状态管理
├── templates/    # 组件模板与预设
├── ai/           # AI 集成
├── i18n/         # 国际化
└── theme/        # 主题切换
```

## 部署

### Vercel（推荐）

```bash
bun install -g vercel
vercel
```

### Netlify

```bash
bun run build
netlify deploy --prod --dir=dist
```

### 静态托管

```bash
bun run build
# 将 dist/ 部署到任意静态托管（GitHub Pages、Nginx、S3 等）
```

构建命令设为 `bun run build`，输出目录为 `dist`。

## 技术栈

| 层 | 选型 |
|-------|--------|
| 框架 | React 19 + TypeScript 6 |
| 构建 | Vite 8 |
| 状态管理 | Zustand |
| 样式 | Tailwind CSS 4 |
| 拖拽 | dnd-kit |
| 测试 | Vitest |
