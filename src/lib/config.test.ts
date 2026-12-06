import { describe, it, expect, afterEach } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadScoringConfig, loadFeatures, loadRolesSeed, clearConfigCache } from "./config";

const WEIGHTS = path.join(process.cwd(), "config", "scoring_weights.yaml");

describe("config layer (spec §5.1, §12)", () => {
  afterEach(() => clearConfigCache());

  it("loads scoring config + a stable content-hash version", () => {
    const { config, configVersion } = loadScoringConfig();
    expect(config.bands.exceptional).toBe(80);
    expect(config.roles.ai_engineer.weights.logic).toBeGreaterThan(0);
    expect(config.roles.admin.weights.role_specific).toBeGreaterThan(0);
    expect(configVersion).toMatch(/^cfg-[0-9a-f]{8}$/);
    clearConfigCache();
    expect(loadScoringConfig().configVersion).toBe(configVersion);
  });

  it("loads features and the 10 seed roles (new ones hidden)", () => {
    expect(loadFeatures().password_login).toBe(true);
    expect(loadRolesSeed().map((r) => r.key)).toContain("ai_engineer");
    expect(loadRolesSeed().length).toBe(10);
    expect(loadRolesSeed().find((r) => r.key === "sales")?.active).toBe(false);
  });

  it("every seed role has weights summing to 1", () => {
    const { config } = loadScoringConfig();
    for (const r of loadRolesSeed()) {
      const w = config.roles[r.key]?.weights;
      expect(w, r.key).toBeDefined();
      expect(Object.values(w!).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
    }
  });

  it("editing a threshold in YAML changes scoring + configVersion, no code deploy", () => {
    const before = loadScoringConfig();
    const original = readFileSync(WEIGHTS, "utf8");
    try {
      writeFileSync(WEIGHTS, original.replace("exceptional: 80", "exceptional: 85"), "utf8");
      clearConfigCache();
      const after = loadScoringConfig();
      expect(after.config.bands.exceptional).toBe(85);
      expect(after.configVersion).not.toBe(before.configVersion);
    } finally {
      writeFileSync(WEIGHTS, original, "utf8");
      clearConfigCache();
    }
  });
});
