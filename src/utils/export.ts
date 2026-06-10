import { useEditorStore } from '../store/editorStore';
import { renderToAscii } from '../engine/renderer';

export function generateAscii(): string {
  const { items, document } = useEditorStore.getState();
  return renderToAscii(items, document.width, document.height);
}

export function generateMarkdown(): string {
  const ascii = generateAscii();
  return '```\n' + ascii + '\n```\n';
}

export function generateJson(): string {
  const { items, document } = useEditorStore.getState();
  return JSON.stringify({
    format: 'ascii-ui-v1',
    canvas: { width: document.width, height: document.height },
    components: items.map(i => ({
      id: i.id,
      type: i.type,
      x: i.x, y: i.y,
      width: i.width, height: i.height,
      props: i.props,
      parentId: i.parentId,
    })),
    ascii: renderToAscii(items, document.width, document.height),
  }, null, 2);
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
