import type { AiConfig, AiLayoutRequest, AiLayoutResponse, AiComponentDef } from './types';
import { buildSystemPrompt } from './prompt';

async function callOpenAI(config: AiConfig, system: string, user: string): Promise<string> {
  const endpoint = config.endpoint || 'https://api.openai.com/v1/chat/completions';
  const model = config.model || 'gpt-4o';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      temperature: 0.3,
      max_tokens: 4096,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 (${res.status}): ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function callAnthropic(config: AiConfig, system: string, user: string): Promise<string> {
  const endpoint = config.endpoint || 'https://api.anthropic.com/v1/messages';
  const model = config.model || 'claude-sonnet-4-20250514';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': config.apiKey, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model,
      system,
      messages: [{ role: 'user', content: user }],
      temperature: 0.3,
      max_tokens: 4096,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 (${res.status}): ${err}`);
  }
  const data = await res.json();
  return data.content?.[0]?.text || '';
}

export async function generateLayout(config: AiConfig, request: AiLayoutRequest): Promise<AiLayoutResponse> {
  const system = buildSystemPrompt(request.canvasWidth, request.canvasHeight);
  const user = request.prompt;

  try {
    let raw: string;
    switch (config.provider) {
      case 'anthropic':
        raw = await callAnthropic(config, system, user);
        break;
      case 'openai':
      case 'custom':
      default:
        raw = await callOpenAI(config, system, user);
        break;
    }

    const parsed = parseResponse(raw);
    return {
      success: parsed.length > 0,
      components: parsed,
      raw,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || '未知错误',
      raw: undefined,
    };
  }
}

function parseResponse(raw: string): AiComponentDef[] {
  let json = raw.trim();

  // Remove markdown code fences if present
  const fenceMatch = json.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) {
    json = fenceMatch[1].trim();
  }

  // Try to parse as JSON array
  try {
    const parsed = JSON.parse(json);
    if (Array.isArray(parsed)) return parsed as AiComponentDef[];
  } catch {
    // Try to find array in text
    const arrMatch = json.match(/\[[\s\S]*\]/);
    if (arrMatch) {
      try {
        const parsed = JSON.parse(arrMatch[0]);
        if (Array.isArray(parsed)) return parsed as AiComponentDef[];
      } catch {
        //
      }
    }
  }

  return [];
}
