import type { AiConfig, AiLayoutResponse, AiComponentDef } from './types';
import { buildSystemPrompt } from './prompt';

async function callOpenAIVision(config: AiConfig, system: string, user: string, imageBase64: string): Promise<string> {
  const endpoint = config.endpoint || 'https://api.openai.com/v1/chat/completions';
  const model = config.model || 'gpt-4o';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: system },
        {
          role: 'user',
          content: [
            { type: 'text', text: user },
            { type: 'image_url', image_url: { url: `data:image/png;base64,${imageBase64}` } },
          ],
        },
      ],
      temperature: 0.3,
      max_tokens: 4096,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Vision API 错误 (${res.status}): ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function callAnthropicVision(config: AiConfig, system: string, user: string, imageBase64: string): Promise<string> {
  const endpoint = config.endpoint || 'https://api.anthropic.com/v1/messages';
  const model = config.model || 'claude-sonnet-4-20250514';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': config.apiKey, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model,
      system,
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: user },
          { type: 'image', source: { type: 'base64', media_type: 'image/png', data: imageBase64 } },
        ],
      }],
      temperature: 0.3,
      max_tokens: 4096,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Vision API 错误 (${res.status}): ${err}`);
  }
  const data = await res.json();
  return data.content?.[0]?.text || '';
}

function parseResponse(raw: string): AiComponentDef[] {
  let json = raw.trim();
  const fenceMatch = json.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) json = fenceMatch[1].trim();
  try {
    const parsed = JSON.parse(json);
    if (Array.isArray(parsed)) return parsed as AiComponentDef[];
  } catch {
    const arrMatch = json.match(/\[[\s\S]*\]/);
    if (arrMatch) {
      try {
        const parsed = JSON.parse(arrMatch[0]);
        if (Array.isArray(parsed)) return parsed as AiComponentDef[];
      } catch { /* */ }
    }
  }
  return [];
}

export async function visionToLayout(
  config: AiConfig,
  imageBase64: string,
  canvasW: number,
  canvasH: number,
): Promise<AiLayoutResponse> {
  const system = buildSystemPrompt(canvasW, canvasH);
  const user = '分析这张截图中的 UI 布局，返回对应的组件数组。尽可能精确地还原布局结构、位置和文本内容。';

  try {
    let raw: string;
    switch (config.provider) {
      case 'anthropic':
        raw = await callAnthropicVision(config, system, user, imageBase64);
        break;
      case 'openai':
      case 'custom':
      default:
        raw = await callOpenAIVision(config, system, user, imageBase64);
        break;
    }
    const parsed = parseResponse(raw);
    return { success: parsed.length > 0, components: parsed, raw };
  } catch (err: any) {
    return { success: false, error: err.message || '未知错误' };
  }
}
