import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

/**
 * Per-role assessment content (spec §4.3). Loaded from content/assessments/{role}.json,
 * authored separately by Mahmoud (§16.1). The server strips `score` (and any
 * interviewer-only fields) before sending items to the candidate (§4.4) — answer
 * keys never enter the candidate bundle.
 */

const CONTENT_DIR = path.join(process.cwd(), "content", "assessments");

export interface ContentOption {
  id: string;
  text: string;
  score: number; // answer key — server-only
}
export interface ContentItem {
  item_id: string;
  type: string; // 'mcq'
  prompt: string;
  options: ContentOption[];
}
export interface ContentSection {
  section_id: string;
  title: string;
  time_limit_seconds: number;
  items: ContentItem[];
}
export interface Assessment {
  role_key: string;
  language: string;
  sections: ContentSection[];
}

// Candidate-safe shapes (no `score`).
export interface PublicOption {
  id: string;
  text: string;
}
export interface PublicItem {
  item_id: string;
  type: string;
  prompt: string;
  options: PublicOption[];
}
export interface PublicSection {
  section_id: string;
  title: string;
  time_limit_seconds: number;
  items: PublicItem[];
}

export function loadAssessment(roleKey: string): Assessment {
  const raw = readFileSync(path.join(CONTENT_DIR, `${roleKey}.json`), "utf8");
  return JSON.parse(raw) as Assessment;
}

/** Stable content hash, snapshotted onto the session at start (audit / §8). */
export function contentVersion(a: Assessment): string {
  return "ct-" + createHash("sha256").update(JSON.stringify(a)).digest("hex").slice(0, 8);
}

/** A section with all answer-key material removed — safe for the candidate client. */
export function publicSection(section: ContentSection): PublicSection {
  return {
    section_id: section.section_id,
    title: section.title,
    time_limit_seconds: section.time_limit_seconds,
    items: section.items.map((it) => ({
      item_id: it.item_id,
      type: it.type,
      prompt: it.prompt,
      options: it.options.map((o) => ({ id: o.id, text: o.text })),
    })),
  };
}

/** Max attainable score for an item (top option) — for section % (spec §5.1). */
export function itemMaxScore(item: ContentItem): number {
  return Math.max(0, ...item.options.map((o) => o.score));
}

/** Server-side score lookup for a chosen option (never trust the client, §4.4). */
export function scoreForChoice(item: ContentItem, optionId: string): number {
  return item.options.find((o) => o.id === optionId)?.score ?? 0;
}
