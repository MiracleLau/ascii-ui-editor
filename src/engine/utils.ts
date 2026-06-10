export function repeat(ch: string, n: number): string {
  return ch.repeat(Math.max(0, n));
}

export function displayWidth(s: string): number {
  let w = 0;
  for (const ch of s) {
    const cp = ch.codePointAt(0)!;
    if (
      (cp >= 0x1100 && cp <= 0x115F) ||
      (cp >= 0x2E80 && cp <= 0xA4CF) ||
      (cp >= 0xAC00 && cp <= 0xD7AF) ||
      (cp >= 0xF900 && cp <= 0xFAFF) ||
      (cp >= 0xFE10 && cp <= 0xFE19) ||
      (cp >= 0xFE30 && cp <= 0xFE6F) ||
      (cp >= 0xFF01 && cp <= 0xFF60) ||
      (cp >= 0xFFE0 && cp <= 0xFFE6) ||
      (cp >= 0x1F300 && cp <= 0x1F9FF) ||
      (cp >= 0x4E00 && cp <= 0x9FFF)
    ) {
      w += 2;
    } else {
      w += 1;
    }
  }
  return w;
}

export function padCenter(text: string, width: number): string {
  const dw = displayWidth(text);
  if (dw >= width) return text;
  const left = Math.floor((width - dw) / 2);
  return ' '.repeat(left) + text + ' '.repeat(width - dw - left);
}

export function padLeft(text: string, width: number): string {
  const dw = displayWidth(text);
  return dw >= width ? text : text + ' '.repeat(width - dw);
}

export function padRight(text: string, width: number): string {
  const dw = displayWidth(text);
  return dw >= width ? text : ' '.repeat(width - dw) + text;
}
