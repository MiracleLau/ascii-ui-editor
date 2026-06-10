export type Renderer = (props: Record<string, any>, width: number, height: number) => string[];

export interface CharCell {
  ch: string;
}
