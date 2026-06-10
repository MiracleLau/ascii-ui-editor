export interface AiConfig {
  provider: 'openai' | 'anthropic' | 'custom';
  apiKey: string;
  endpoint?: string;
  model?: string;
}

export interface AiLayoutRequest {
  prompt: string;
  canvasWidth: number;
  canvasHeight: number;
}

export interface AiLayoutResponse {
  success: boolean;
  components?: AiComponentDef[];
  error?: string;
  raw?: string;
}

export interface AiComponentDef {
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  props: Record<string, any>;
  parentId?: string | null;
}
