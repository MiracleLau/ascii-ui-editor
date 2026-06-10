# ASCII UI Editor

A drag-and-drop UI layout editor that generates Unicode box-drawing ASCII output. Designed for AI developers to create UI mockups that LLMs can read directly without visual models.

## Features

- 19 UI components (Window, Button, Input, Table, Tabs, etc.)
- Drag & drop components onto canvas
- Component nesting (containers)
- Multi-select, alignment, layer management
- Real-time ASCII preview with one-click copy
- Export to Markdown / JSON
- AI-powered layout generation (Prompt / Screenshot / Codegen)
- i18n: English / Chinese
- Theme: Dark / Light

## Screenshot

![ASCII UI Editor](images/main.jpg)

## Quick Start

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Project Structure

```
src/
├── components/   # React UI components
│   ├── layout/   # Toolbar, MainLayout, LayerPanel
│   ├── palette/  # Component library panel
│   ├── canvas/   # Canvas area, drag & drop
│   ├── properties/ # Property editor
│   └── output/   # ASCII preview
├── engine/       # ASCII rendering engine
│   ├── renderers/ # 19 component renderers
│   └── renderer.ts # Render pipeline
├── store/        # Zustand state management
├── templates/    # Component templates & presets
├── ai/           # AI integration (provider, vision, codegen)
├── i18n/         # Internationalization
└── theme/        # Theme switching
```

## Deployment

### Vercel (recommended)

```bash
bun install -g vercel
vercel
```

### Netlify

```bash
bun run build
netlify deploy --prod --dir=dist
```

### Static hosting

```bash
bun run build
# Deploy dist/ to any static host (GitHub Pages, Nginx, S3, etc.)
```

Set the build command to `bun run build` and output directory to `dist`.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TypeScript 6 |
| Build | Vite 8 |
| State | Zustand |
| Styling | Tailwind CSS 4 |
| Drag | dnd-kit |
| Test | Vitest |
