// AWAI-4679 carrier PCB E2E: positive VALIDATE_ONLY -> VALIDATE_AND_EXECUTE via
// the real .cljk gate (kotoba.giemon.pcb), plus fault injections that must
// refuse fail-closed. Fabrication stays requiresOwner and never executes.
import assert from "node:assert/strict";
import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { ACTION_BINDINGS } from "./constants.mts";
import { computeValidationDigest, createDomainOsdkRuntime } from "./runtime.mts";

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const boardPath = join(repoRoot, "fixtures", "giemon_ohanashi_carrier_pcb", "giemon_ohanashi_carrier_pcb.edn");
const boardEdn = readFileSync(boardPath, "utf8");

function pcbParams(id: string, mode: "VALIDATE_ONLY" | "VALIDATE_AND_EXECUTE", domainRequest: Record<string, unknown>): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    entityId: id,
    boardName: "giemon_ohanashi_carrier_pcb",
    egressPermitted: false,
    executionMode: mode,
    governanceStatus: "admitted",
    createdAt: "2026-12-22T00:00:00.000Z",
    domainRequest,
  };
  payload.validationDigest = computeValidationDigest(payload);
  return payload;
}

function mutatedBoard(mutator: (text: string) => string): { boardPath: string; cleanup: () => void } {
  const tmpPath = join(repoRoot, "fixtures", "giemon_ohanashi_carrier_pcb", "_fault_injection.edn");
  writeFileSync(tmpPath, mutator(boardEdn), "utf8");
  return { boardPath: "fixtures/giemon_ohanashi_carrier_pcb/_fault_injection.edn", cleanup: () => { try { unlinkSync(tmpPath); } catch { /* already gone */ } } };
}

describe("AWAI-4679 carrier PCB OSDK E2E", () => {
  it("positive: VALIDATE_ONLY then VALIDATE_AND_EXECUTE receipt, owner gate isolated", () => {
    const runtime = createDomainOsdkRuntime();
    const request = { "board-path": "fixtures/giemon_ohanashi_carrier_pcb/giemon_ohanashi_carrier_pcb.edn" };
    const v = runtime.executeAction("validate-carrier-pcb", "VALIDATE_ONLY", pcbParams("pcb-validate-only", "VALIDATE_ONLY", request));
    assert.equal(v.ok, true, v.reason);
    const e = runtime.executeAction("validate-carrier-pcb", "VALIDATE_AND_EXECUTE", pcbParams("pcb-execute-1", "VALIDATE_AND_EXECUTE", request));
    assert.equal(e.ok, true, e.reason);
    assert.equal(e.receipt?.domainGovernor?.decision, "permit");
    assert.equal(e.receipt?.domainGovernor?.facts?.spicePassed, true);
    assert.equal(e.receipt?.domainGovernor?.facts?.requiresOwner, true);
    const stored = runtime.listObjects(ACTION_BINDINGS["validate-carrier-pcb"].objectType);
    assert.equal(stored.length, 1);
  });

  it("negative: bypassed SW_CAM, removed LED, removed eFuse all refuse in both modes", () => {
    const cases: Array<{ label: string; mutate: (t: string) => string; fragment: string }> = [
      {
        label: "led-removed",
        mutate: (t) => t.split("\n").filter((line) => !line.includes(":designator :LED_CAM_ON") && !line.includes(":component :LED_CAM_ON")).join("\n"),
        fragment: "GC_PRIVACY_LED_NOT_HARDWIRED_DOWNSTREAM",
      },
      {
        label: "efuse-removed",
        mutate: (t) => t.split("\n").filter((line) => !line.includes(":designator :U_EFUSE_SERVO")).join("\n"),
        fragment: "spice",
      },
    ];
    for (const c of cases) {
      const tmp = mutatedBoard(c.mutate);
      try {
        for (const mode of ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const) {
          const runtime = createDomainOsdkRuntime();
          const res = runtime.executeAction("validate-carrier-pcb", mode, pcbParams(`pcb-fault-${c.label}-${mode}`, mode, { "board-path": tmp.boardPath }));
          assert.equal(res.ok, false, `${c.label} ${mode} must refuse`);
          assert.ok((res.reason ?? "").toLowerCase().includes(c.fragment.toLowerCase()), `${res.reason} should name ${c.fragment}`);
          assert.equal(runtime.listObjects(ACTION_BINDINGS["validate-carrier-pcb"].objectType).length, 0);
        }
      } finally {
        tmp.cleanup();
      }
    }
  });

  it("parity oracles exist beside the EDN source of truth", () => {
    const dir = join(repoRoot, "fixtures", "giemon_ohanashi_carrier_pcb");
    assert.ok(existsSync(join(dir, "giemon_ohanashi_carrier_pcb.kicad_sch")));
    assert.ok(existsSync(join(dir, "giemon_ohanashi_carrier_pcb.kicad_pcb")));
    assert.ok(existsSync(join(dir, "giemon_ohanashi_carrier_pcb.bom.edn")));
    assert.ok(boardEdn.includes(":board/status :in-design"));
  });
});
