const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', quot: '"', apos: "'", nbsp: ' ', hellip: '…',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
};

/** Decodes the entities WordPress puts in titles and excerpts. &lt; and &gt; stay encoded on purpose. */
function decodeEntities(text: string): string {
  return text.replace(/&(?:#(\d+)|([a-z]+));/gi, (match, code, name) => {
    if (name) return NAMED_ENTITIES[name.toLowerCase()] ?? match;
    const char = String.fromCodePoint(Number(code));
    return char === '<' || char === '>' ? match : char;
  });
}

export function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, '')).trim();
}

/** Turns blank lines in plain CMS text into paragraphs. Text that already has block tags is left alone. */
export function toParagraphs(html: string): string {
  if (/<(p|div|ul|ol|h[1-6])\b/i.test(html)) return html;
  return html
    .split(/\r?\n\s*\r?\n/)
    .filter((part) => part.trim())
    .map((part) => `<p>${part.trim()}</p>`)
    .join('');
}

export function formatDate(date: string): string {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function readingTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return words ? `${Math.max(1, Math.round(words / 220))} min read` : '';
}

export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
