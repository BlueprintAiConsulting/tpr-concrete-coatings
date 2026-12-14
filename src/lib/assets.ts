function getNormalizedBase(): string {
  const base = import.meta.env.BASE_URL;
  return base.endsWith('/') ? base : `${base}/`;
}

export function resolveImagePath(fileName: string): string {
  const cleanFile = fileName.startsWith('/') ? fileName.slice(1) : fileName;
  return `${getNormalizedBase()}images/${cleanFile}`;
}

export function resolveVideoPath(fileName: string): string {
  const cleanFile = fileName.startsWith('/') ? fileName.slice(1) : fileName;
  return `${getNormalizedBase()}video/${cleanFile}`;
}
