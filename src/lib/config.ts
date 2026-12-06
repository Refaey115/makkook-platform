import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { load as yamlLoad } from "js-yaml";
import { z } from "zod";

/**
 * Config layer (spec §5.1, §12). Scoring weights, bands, roles, and feature flags
 * live in versioned YAML under /config and are read here — never hard-coded. A
 * change is a file edit + configVersion bump, no code deploy. configVersion (a
 * content hash of the scoring config) is stamped on every report for auditable
 * reconstruction. Mechanism adapted from the IQ&EQ app's loader.
 */

// Resolve from the working directory (project root in dev; the standalone root in
// Docker, where the Dockerfile copies /config next to server.js).
const CONFIG_DIR = path.join(process.cwd(), "config");

function readYaml(file: string): unknown {
  return yamlLoad(readFileSync(path.join(CONFIG_DIR, file), "utf8"));
}

// ── Scoring config ───────────────────────────────────────────────────────────
const ScoringZ = z.object({
  bands: z.object({ exceptional: z.number(), strong: z.number(), threshold: z.number() }),
  roles: z.record(z.string(), z.object({ weights: z.record(z.string(), z.number()) })),
});
export type ScoringConfig = z.infer<typeof ScoringZ>;

const FeaturesZ = z.object({
  features: z.object({
    google_sso: z.boolean(),
    password_login: z.boolean(),
    shuffle_options: z.boolean(),
    candidate_pdf: z.boolean(),
  }),
});
export type Features = z.infer<typeof FeaturesZ>["features"];

const RolesZ = z.object({
  roles: z.array(z.object({ key: z.string(), label: z.string(), active: z.boolean().optional() })),
});

function stableStringify(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.keys(v as object).sort().map((k) => `${k}:${stableStringify((v as Record<string, unknown>)[k])}`).join(",")}}`;
  return JSON.stringify(v);
}

let scoringCache: { config: ScoringConfig; configVersion: string } | null = null;

/** The scoring config + a stable content-hash version (auditable, §5.1). */
export function loadScoringConfig() {
  if (scoringCache) return scoringCache;
  const config = ScoringZ.parse(readYaml("scoring_weights.yaml"));
  const configVersion = "cfg-" + createHash("sha256").update(stableStringify(config)).digest("hex").slice(0, 8);
  scoringCache = { config, configVersion };
  return scoringCache;
}

/** Version stamp for a report scored with DB-stored role weights. */
export function weightsVersion(bands: ScoringConfig["bands"], weights: Record<string, number>): string {
  return "cfg-" + createHash("sha256").update(stableStringify({ bands, weights })).digest("hex").slice(0, 8);
}

let featuresCache: Features | null = null;
export function loadFeatures(): Features {
  if (featuresCache) return featuresCache;
  featuresCache = FeaturesZ.parse(readYaml("features.yaml")).features;
  return featuresCache;
}

/** Default roles for the seed (spec §4.1). */
export function loadRolesSeed(): { key: string; label: string; active?: boolean }[] {
  return RolesZ.parse(readYaml("roles.yaml")).roles;
}

/** Test hook. */
export function clearConfigCache() {
  scoringCache = null;
  featuresCache = null;
}
