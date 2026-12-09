/**
 * Rykko source registry (Doc 12 §06: only approved, owned, versioned sources may ground answers)
 * and the server-side loader that builds one search index over all of them.
 *
 * Server only: reads lib/rykko/site-index.json from disk at runtime, so a rebuild of the
 * website refreshes what Rykko knows without code changes.
 */
import fs from "node:fs";
import path from "node:path";
import { DOC_KERNELS } from "./doc-kernels";
import { DOC_REPLIES } from "./doc-replies";
import { KNOWLEDGE } from "./knowledge";
import { livePassages } from "./live";
import { createSearcher, type Passage, type Searcher } from "./retrieval";

export type SourceStatus = "active" | "draft" | "not-connected";

export type SourceInfo = {
  id: string;
  label: string;
  /** What Rykko may do with it. */
  use: string;
  status: SourceStatus;
  owner: string;
  updated: string;
};

export const SOURCE_REGISTRY: SourceInfo[] = [
  {
    id: "kb",
    label: "Rykko answer library (lib/rykko/knowledge.ts)",
    use: "Primary answers, written from website pages. Shown directly and used by the AI layer.",
    status: "draft",
    owner: "Product + Support (approval pending, Doc 02)",
    updated: "2026-11-16",
  },
  {
    id: "page",
    label: "Zoiko Rides website pages (site-index.json, rebuilt on every build)",
    use: "Searched for questions the answer library does not cover; quoted word for word with a link.",
    status: "active",
    owner: "Website team",
    updated: "generated at build time",
  },
  {
    id: "doc",
    label: "Doc 02 safe answer kernels F001–F072",
    use: "Conservative general guidance; never market-specific values. AI layer may use them as wording.",
    status: "draft",
    owner: "Product / Legal / Safety (approval pending)",
    updated: "2026-11-13",
  },
  {
    id: "doc-replies",
    label: "Approved replies R01–R15 from Docs 01, 02, 03, 04 and 08 (lib/rykko/doc-replies.ts)",
    use: "Exact document wording for fares, refunds, holds, fare reviews, card fraud and account limits; quoted word for word.",
    status: "draft",
    owner: "Product / Legal / Safety (approval pending)",
    updated: "2026-11-17",
  },
  {
    id: "live",
    label: "Live URL store (lib/rykko/live-sources.json + RYKKO_LIVE_SOURCES)",
    use: "Approved external pages, fetched on the server and refreshed on a schedule; quoted word for word with a link.",
    status: "active",
    owner: "Website / Support content owners",
    updated: "refreshed automatically",
  },
  // Live data (Docs 05–09). Proposed APIs only; no endpoint, contract or key exists yet,
  // so Rykko must never claim live trip, fare, payment, refund or driver facts.
  { id: "trips", label: "Trips & live tracking API (Doc 05/09)", use: "Not available: Rykko says it cannot see trips.", status: "not-connected", owner: "Platform", updated: "—" },
  { id: "fares", label: "Fare quote API (Doc 03, gate G2)", use: "Not available: Rykko never quotes prices.", status: "not-connected", owner: "Pricing", updated: "—" },
  { id: "payments", label: "Payments & refunds API (Doc 08, gate G3)", use: "Not available: Rykko never states payment or refund status.", status: "not-connected", owner: "Finance", updated: "—" },
  { id: "identity", label: "Login / OTP identity (Doc 07, decision D5)", use: "Not available: Rykko is anonymous and never handles codes.", status: "not-connected", owner: "Identity", updated: "—" },
  { id: "support-cases", label: "Support case API (Doc 04)", use: "Not available: Rykko links to support pages instead of creating cases.", status: "not-connected", owner: "Support", updated: "—" },
];

type SiteIndex = {
  generatedAt: string;
  chunks: { id: string; route: string; title: string; heading: string; text: string }[];
};

const INDEX_FILE = path.join(process.cwd(), "lib", "rykko", "site-index.json");

let cache: { mtime: number; liveVersion: number; searcher: Searcher; siteGeneratedAt: string } | null = null;

function kbPassages(): Passage[] {
  return KNOWLEDGE.map((e) => ({
    id: e.id,
    kind: "kb" as const,
    title: e.question,
    heading: e.keywords.join(" "),
    // Detail points are part of the approved text: searchable and quotable by the AI layer.
    text: [e.answer, ...(e.details ?? [])].join(" "),
    href: e.links[0]?.href ?? "/help-center",
  }));
}

function docPassages(): Passage[] {
  return [...DOC_KERNELS, ...DOC_REPLIES].map((k) => ({
    id: k.id,
    kind: "doc" as const,
    title: k.question,
    heading: k.section,
    text: k.answer,
    href: "/help-center",
  }));
}

/** Website sections that are only links to other pages, never an answer. */
const NAV_ONLY_HEADING = /^choose your next step$/i;

function sitePassages(): { passages: Passage[]; generatedAt: string } {
  try {
    const index = JSON.parse(fs.readFileSync(INDEX_FILE, "utf8")) as SiteIndex;
    return {
      generatedAt: index.generatedAt,
      // Navigation cards ("Choose your next step: Request a Ride, Become a Driver…") answer nothing,
      // but their words matched questions like "can I choose my driver" (live testing, 2026-11-19).
      passages: index.chunks
        .filter((c) => !NAV_ONLY_HEADING.test(c.heading.trim()))
        .map((c) => ({
          id: c.id,
          kind: "page" as const,
          title: c.title.replace(/\s*\|\s*Zoiko Rides.*$/i, "").trim(),
          heading: c.heading,
          text: c.text,
          href: c.route,
        })),
    };
  } catch {
    return { passages: [], generatedAt: "missing" };
  }
}

/**
 * One searcher over every source: approved answers, Doc 02 guidance, the website index and the
 * live URL store. Rebuilds when the website index file changes or new live data arrives.
 */
export function getSearcher(): { searcher: Searcher; siteGeneratedAt: string } {
  let mtime = 0;
  try {
    mtime = fs.statSync(INDEX_FILE).mtimeMs;
  } catch {
    /* index missing: search answers and kernels only */
  }
  const live = livePassages();
  if (!cache || cache.mtime !== mtime || cache.liveVersion !== live.version) {
    const site = sitePassages();
    // A live page that repeats text the website index already has (e.g. a page of this same site)
    // adds nothing and would take a retrieval slot from a different source: keep only new text.
    const known = new Set(site.passages.map((p) => squash(p.text)));
    const fresh = live.passages.filter((p) => !known.has(squash(p.text)));
    cache = {
      mtime,
      liveVersion: live.version,
      searcher: createSearcher([...kbPassages(), ...docPassages(), ...site.passages, ...fresh]),
      siteGeneratedAt: site.generatedAt,
    };
  }
  return { searcher: cache.searcher, siteGeneratedAt: cache.siteGeneratedAt };
}

/** Text compared without case, punctuation or spacing differences. */
function squash(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
