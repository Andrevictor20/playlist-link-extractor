export function parsePlaylistUrl(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const listParam = parsedUrl.searchParams.get('list');
    
    if (listParam) {
      return listParam;
    }
    
    // Some users might just paste the list ID directly
    // Let's do a basic check if it looks like an ID
    if (/^[A-Za-z0-9_-]{13,}$/.test(url)) {
      return url;
    }
    
    return null;
  } catch (error) {
    // If new URL() fails, check if it's a raw ID
    if (/^[A-Za-z0-9_-]{13,}$/.test(url)) {
      return url;
    }
    return null;
  }
}
