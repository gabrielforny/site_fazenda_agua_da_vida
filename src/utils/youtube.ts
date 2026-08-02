export function extractYoutubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.slice(1) || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const shortsMatch = parsed.pathname.match(/\/shorts\/([\w-]+)/);
      if (shortsMatch) return shortsMatch[1];
    }
    return null;
  } catch {
    return null;
  }
}

export function isValidVideoUrl(url: string | undefined): url is string {
  if (!url) return false;
  if (url.startsWith('INSERIR_')) return false;
  return Boolean(extractYoutubeId(url));
}
