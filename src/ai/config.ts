export const AI_STORAGE_KEY = 'ascii-ui-ai-config';

export const PROVIDER_OPTIONS = [
  { value: 'openai', label: 'OpenAI', models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'] },
  { value: 'anthropic', label: 'Anthropic Claude', models: ['claude-sonnet-4-20250514', 'claude-3-5-sonnet-20241022', 'claude-3-5-haiku-20241022'] },
  { value: 'custom', label: 'Custom (OpenAI Compatible)', models: [] },
] as const;
