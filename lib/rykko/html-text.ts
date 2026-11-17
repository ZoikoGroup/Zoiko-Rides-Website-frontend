/**
 * Turns an HTML page into quotable passages (one per section, split at headings).
 * Pure function: used for live URL sources at runtime and covered by the test suite.
 * (scripts/build-rykko-index.mjs does the same for the prerendered website at build time.)
 */

export type PageChunk = { title: string; heading: string; text: string };

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”",
  mdash: "—", ndash: "–", hellip: "…", middot: "·", trade: "™", copy: "©", reg: "®",
};

function decode(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m: string, n: string) => ENTITIES[n.toLowerCase()] ?? m);
}

const MAX_CHUNK = 900;
const MIN_CHUNK = 80;

export function htmlToChunks(html: string, fallbackTitle = ""): PageChunk[] {
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? fallbackTitle).replace(/\s+/g, " ").trim();
  // Prefer the main content; fall back to <article>, then <body>.
  let body =
    html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ??
    html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] ??
    html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ??
    html;
  body = body
    .replace(/<(script|style|svg|noscript|template|nav|header|footer|form|button|select|iframe)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<h([1-4])[^>]*>/gi, "\n§H ")
    .replace(/<\/h[1-4]>/gi, "\n")
    .replace(/<(br|\/p|\/li|\/div|\/section|\/article|\/td|\/th|\/tr|\/dt|\/dd|\/span)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  const lines = decode(body)
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const chunks: PageChunk[] = [];
  let heading = title;
  let buf: string[] = [];
  const flush = () => {
    const text = buf.join(" ").replace(/\s+/g, " ").trim();
    buf = [];
    if (text.length >= MIN_CHUNK) chunks.push({ title, heading, text });
  };
  for (const line of lines) {
    if (line.startsWith("§H ")) {
      flush();
      heading = line.slice(3).trim() || heading;
      continue;
    }
    // Placeholder/demo text and link labels are not facts about the service.
    if (/\b(sample|placeholder|lorem ipsum|dummy|for illustration)\b/i.test(line)) continue;
    if (/[→›»]\s*\.?$/.test(line) || line.split(" ").length < 3) continue;
    if (buf.join(" ").length + line.length > MAX_CHUNK) flush();
    buf.push(/[.!?:]$/.test(line) ? line : `${line}.`);
  }
  flush();
  return chunks;
}
