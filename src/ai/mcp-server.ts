// @ts-nocheck
/**
 * MCP (Model Context Protocol) Server for ASCII UI Editor.
 * Run: bun run src/ai/mcp-server.ts
 *
 * Exposes tools for AI agents to programmatically create UI layouts.
 */

import { templateMap } from '../templates';
import { renderToAscii } from '../engine/renderer';

interface CanvasItem {
  id: string;
  type: string;
  x: number; y: number;
  width: number; height: number;
  zIndex: number;
  parentId: string | null;
  locked: boolean;
  visible: boolean;
  props: Record<string, any>;
}

let items: CanvasItem[] = [];
let nextId = 1;

function generateId(): string {
  return `item_${nextId++}`;
}

function getCanvasSize(): { width: number; height: number } {
  return { width: 80, height: 40 };
}

const tools: Record<string, (args: any) => any> = {
  list_component_types: () => {
    return Array.from(templateMap.entries()).map(([type, tmpl]) => ({
      type,
      label: tmpl.label,
      category: tmpl.category,
      defaultWidth: tmpl.defaultWidth,
      defaultHeight: tmpl.defaultHeight,
      props: Object.keys(tmpl.defaultProps),
    }));
  },

  add_item: (args: { type: string; x: number; y: number; width?: number; height?: number; props?: Record<string, any> }) => {
    const tmpl = templateMap.get(args.type as any);
    if (!tmpl) return { error: `未知组件类型: ${args.type}` };
    const id = generateId();
    const item: CanvasItem = {
      id,
      type: args.type,
      x: args.x, y: args.y,
      width: args.width || tmpl.defaultWidth,
      height: args.height || tmpl.defaultHeight,
      zIndex: items.length,
      parentId: null,
      locked: false,
      visible: true,
      props: args.props || { ...tmpl.defaultProps },
    };
    items.push(item);
    return { id, item };
  },

  update_item: (args: { id: string; x?: number; y?: number; width?: number; height?: number; props?: Record<string, any> }) => {
    const idx = items.findIndex(i => i.id === args.id);
    if (idx === -1) return { error: `未找到组件: ${args.id}` };
    items[idx] = { ...items[idx], ...args };
    return { item: items[idx] };
  },

  remove_item: (args: { id: string }) => {
    const len = items.length;
    items = items.filter(i => i.id !== args.id);
    return { removed: items.length < len };
  },

  clear_canvas: () => {
    items = [];
    nextId = 1;
    return { ok: true };
  },

  get_ascii: () => {
    const { width, height } = getCanvasSize();
    return { ascii: renderToAscii(items as any[], width, height), items: items.length };
  },

  get_layout: () => {
    const { width, height } = getCanvasSize();
    return {
      canvas: { width, height },
      items,
      ascii: renderToAscii(items as any[], width, height),
    };
  },

  load_layout: (args: { items: CanvasItem[] }) => {
    items = args.items || [];
    nextId = items.length + 1;
    return { loaded: items.length };
  },
};

// === MCP stdio transport ===
// Protocol: JSON-RPC 2.0 over stdin/stdout

process.stdin.setEncoding('utf-8');
let buffer = '';

process.stdin.on('data', (chunk: string) => {
  buffer += chunk;
  const lines = buffer.split('\n');
  buffer = lines.pop() || '';

  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const request = JSON.parse(line);
      handleRequest(request);
    } catch {
      // malformed JSON, skip
    }
  }
});

function handleRequest(request: any) {
  const { id, method, params } = request;

  // MCP initialization
  if (method === 'initialize') {
    sendResponse(id, {
      protocolVersion: '2024-11-05',
      capabilities: {
        tools: Object.keys(tools).map(name => ({
          name,
          description: getToolDescription(name),
          inputSchema: getInputSchema(name),
        })),
      },
      serverInfo: { name: 'ascii-ui-editor', version: '1.0.0' },
    });
    return;
  }

  if (method === 'notifications/initialized') {
    // noop
    return;
  }

  if (method === 'tools/list') {
    sendResponse(id, {
      tools: Object.keys(tools).map(name => ({
        name,
        description: getToolDescription(name),
        inputSchema: getInputSchema(name),
      })),
    });
    return;
  }

  if (method === 'tools/call') {
    const tool = tools[params.name];
    if (!tool) {
      sendError(id, -32601, `未知工具: ${params.name}`);
      return;
    }
    try {
      const result = tool(params.arguments || {});
      sendResponse(id, { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] });
    } catch (err: any) {
      sendError(id, -32603, err.message);
    }
    return;
  }

  // Unknown method
  sendError(id, -32601, `未知方法: ${method}`);
}

function sendResponse(id: any, result: any) {
  writeMessage({ jsonrpc: '2.0', id, result });
}

function sendError(id: any, code: number, message: string) {
  writeMessage({ jsonrpc: '2.0', id, error: { code, message } });
}

function writeMessage(msg: any) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function getToolDescription(name: string): string {
  const descs: Record<string, string> = {
    list_component_types: '列出所有可用组件类型及其默认属性',
    add_item: '添加一个组件到画布',
    update_item: '更新现有组件的位置、尺寸或属性',
    remove_item: '从画布删除一个组件',
    clear_canvas: '清空画布所有组件',
    get_ascii: '获取当前布局的 ASCII 渲染输出',
    get_layout: '获取当前完整布局数据 + ASCII 输出',
    load_layout: '加载一个完整布局（替换当前所有组件）',
  };
  return descs[name] || '';
}

function getInputSchema(name: string): any {
  const schemas: Record<string, any> = {
    add_item: {
      type: 'object',
      required: ['type', 'x', 'y'],
      properties: {
        type: { type: 'string', description: '组件类型' },
        x: { type: 'number', description: 'X 坐标' },
        y: { type: 'number', description: 'Y 坐标' },
        width: { type: 'number', description: '宽度' },
        height: { type: 'number', description: '高度' },
        props: { type: 'object', description: '组件属性' },
      },
    },
    update_item: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'string', description: '组件 ID' },
        x: { type: 'number' }, y: { type: 'number' },
        width: { type: 'number' }, height: { type: 'number' },
        props: { type: 'object' },
      },
    },
    remove_item: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } },
    },
    load_layout: {
      type: 'object',
      required: ['items'],
      properties: { items: { type: 'array', items: { type: 'object' } } },
    },
  };
  return schemas[name] || { type: 'object', properties: {} };
}

// Startup message
const pkg = { version: '1.0.0' };
process.stderr.write(`[MCP] ASCII UI Editor Server v${pkg.version} ready\n`);
process.stderr.write(`[MCP] Tools available: ${Object.keys(tools).join(', ')}\n`);
