import { describe, it, expect, afterEach } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadScoringConfig, loadFeatures, loadRolesSeed, clearConfigCache } from "./config";

const WEIGHTS = path.join(process.cwd(), "config", "scoring_weights.yaml");

describe("config layer (spec §5.1, §12)", () => {
  afterEach(() => clearConfigCache());

  it("loads scoring config + a stable content-hash version", () => {
    const { config, configVersion } = loadScoringConfig();
    expect(config.bands.excellent).toBe(85);
    expect(config.roles.ai_engineer.weights.logic).toBeGreaterThan(0);
    expect(configVersion).toMatch(/^cfg-[0-9a-f]{8}$/);
    clearConfigCache();
    expect(loadScoringConfig().configVersion).toBe(configVersion);
  });

  it("loads features and the 6 seed roles", () => {
    expect(loadFeatures().password_login).toBe(true);
    expect(loadRolesSeed().map((r) => r.key)).toContain("ai_engineer");
    expect(loadRolesSeed().length).toBe(6);
  });

  it("editing a weight in YAML changes scoring + configVersion, no code deploy", () => {
    const before = loadScoringConfig();
    const original = readFileSync(WEIGHTS, "utf8");
    try {
      writeFileSync(WEIGHTS, original.replace("excellent: 85", "excellent: 90"), "utf8");
      clearConfigCache();
      const after = loadScoringConfig();
      expect(after.config.bands.excellent).toBe(90);
      expect(after.configVersion).not.toBe(before.configVersion);
    } finally {
      writeFileSync(WEIGHTS, original, "utf8");
      clearConfigCache();
    }
  });
});
