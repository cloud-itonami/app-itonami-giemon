// AWAI-4681 mechanical CAD OSDK E2E: positive VALIDATE_ONLY -> VALIDATE_AND_EXECUTE via the real .cljk gate (kotoba.giemon.cad), plus fault injections that must refuse fail-closed. Fabrication stays requiresOwner.
import assert from "node:assert/strict";
import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { ACTION_BINDINGS } from "./constants.mts";
import { computeValidationDigest, createDomainOsdkRuntime } from "./runtime.mts";

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const cadPathRel = "fixtures/giemon_ohanashi_cad/giemon_ohanashi_cad.edn";
const cadEdn = readFileSync(join(repoRoot, cadPathRel), "utf8");

function cadParams(id: string, mode: "VALIDATE_ONLY" | "VALIDATE_AND_EXECUTE", domainRequest: Record<string, unknown>): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    entityId: id,
    assemblyName: "giemon_ohanashi_cad",
    egressPermitted: false,
    executionMode: mode,
    governanceStatus: "admitted",
    createdAt: "2026-12-22T00:00:00.000Z",
    domainRequest,
  };
  payload.validationDigest = computeValidationDigest(payload);
  return payload;
}

function mutatedCad(mutator: (text: string) => string): { relPath: string; cleanup: () => void } {
  const tmpPath = join(repoRoot, "fixtures", "giemon_ohanashi_cad", "_fault_injection.edn");
  writeFileSync(tmpPath, mutator(cadEdn), "utf8");
  return { relPath: "fixtures/giemon_ohanashi_cad/_fault_injection.edn", cleanup: () => { try { unlinkSync(tmpPath); } catch { /* already gone */ } } };
}

describe("AWAI-4681 mechanical CAD OSDK E2E", () => {
  it("positive VALIDATE_ONLY then VALIDATE_AND_EXECUTE, owner gate isolated", () => {
    const runtime = createDomainOsdkRuntime();
    const request = { "cad-path": cadPathRel };
    const v = runtime.executeAction("validate-mechanical-cad", "VALIDATE_ONLY", cadParams("cad-validate-only", "VALIDATE_ONLY", request));
    assert.equal(v.ok, true, v.reason);
    const e = runtime.executeAction("validate-mechanical-cad", "VALIDATE_AND_EXECUTE", cadParams("cad-execute-1", "VALIDATE_AND_EXECUTE", request));
    assert.equal(e.ok, true, e.reason);
    assert.equal(e.receipt?.domainGovernor?.decision, "permit");
    assert.equal(e.receipt?.domainGovernor?.facts?.pcbParityPassed, true);
    assert.equal(e.receipt?.domainGovernor?.facts?.kinematicsParityPassed, true);
    assert.equal(e.receipt?.domainGovernor?.facts?.stlValid, true);
    assert.equal(e.receipt?.domainGovernor?.facts?.stepValid, true);
    assert.equal(e.receipt?.domainGovernor?.facts?.requiresOwner, true);
    assert.ok(Number(e.receipt?.domainGovernor?.facts?.totalMassG) <= 1480);
    const stored = runtime.listObjects(ACTION_BINDINGS["validate-mechanical-cad"].objectType);
    assert.equal(stored.length, 1);
  });

  it("negative pinch, shutter, standoff, STL faults refuse in both modes", () => {
    const cases: Array<{ label: string; mutate?: (t: string) => string; request?: Record<string, unknown>; fragment: string }> = [
      { label: "pinch", mutate: (t) => t.replaceAll(":pinch-gaps-mm [2.5 14.0]", ":pinch-gaps-mm [6.5]"), fragment: "finger-trap" },
      { label: "shutter", mutate: (t) => t.replace(":closed-occlusion-ratio 1.0", ":closed-occlusion-ratio 0.4"), fragment: "shutter" },
      { label: "standoff", mutate: (t) => t.replace(":pcb-standoff-pos [5.0 5.0]", ":pcb-standoff-pos [5.6 5.0]"), fragment: "standoff" },
      { label: "stl", request: { "cad-path": cadPathRel, "stl-text": "solid broken\nendsolid broken\n" }, fragment: "stl" },
    ];
    for (const c of cases) {
      const tmp = c.mutate ? mutatedCad(c.mutate) : null;
      try {
        const req = c.request ?? { "cad-path": tmp!.relPath };
        for (const mode of ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const) {
          const runtime = createDomainOsdkRuntime();
          const res = runtime.executeAction("validate-mechanical-cad", mode, cadParams("cad-fault-" + c.label + "-" + mode, mode, req));
          assert.equal(res.ok, false, c.label + " " + mode + " must refuse");
          assert.ok((res.reason ?? "").toLowerCase().includes(c.fragment.toLowerCase()), (res.reason ?? "") + " should name " + c.fragment);
          assert.equal(runtime.listObjects(ACTION_BINDINGS["validate-mechanical-cad"].objectType).length, 0);
        }
      } finally {
        tmp?.cleanup();
      }
    }
  });

  it("parity oracles exist beside the EDN source of truth", () => {
    const dir = join(repoRoot, "fixtures", "giemon_ohanashi_cad");
    assert.ok(existsSync(join(dir, "giemon_ohanashi_cad.step")));
    assert.ok(existsSync(join(dir, "giemon_ohanashi_internal_frame.stl")));
    assert.ok(existsSync(join(dir, "giemon_ohanashi_outer_shell.scad")));
    assert.ok(cadEdn.includes(":cad/status :in-design"));
  });
});

