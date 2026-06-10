import type { AiConfig } from './types';

const CODEGEN_SYSTEM = `你是一个前端代码生成专家。根据 ASCII UI 布局，生成对应的 React + Tailwind CSS 组件代码。

规则：
1. 使用 TypeScript + React 18+ + Tailwind CSS
2. 生成的代码必须是完整可用的 React 组件
3. 使用函数式组件
4. 模拟真实 UI 样式（不是 ASCII 字符）
5. 英文 class 命名
6. 仅返回代码，不要解释`;

export async function asciiToCode(config: AiConfig, ascii: string): Promise<string> {
  const user = `根据以下 ASCII UI 布局生成 React + Tailwind 组件代码：\n\n\`\`\`\n${ascii}\n\`\`\``;

  switch (config.provider) {
    case 'anthropic': {
      const endpoint = config.endpoint || 'https://api.anthropic.com/v1/messages';
      const model = config.model || 'claude-sonnet-4-20250514';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': config.apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model,
          system: CODEGEN_SYSTEM,
          messages: [{ role: 'user', content: user }],
          temperature: 0.3,
          max_tokens: 4096,
        }),
      });
      const data = await res.json();
      return data.content?.[0]?.text || '';
    }
    case 'openai':
    case 'custom':
    default: {
      const endpoint = config.endpoint || 'https://api.openai.com/v1/chat/completions';
      const model = config.model || 'gpt-4o';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: CODEGEN_SYSTEM },
            { role: 'user', content: user },
          ],
          temperature: 0.3,
          max_tokens: 4096,
        }),
      });
      const data = await res.json();
      return data.choices?.[0]?.message?.content || '';
    }
  }
}
