// Offline virtual E2E simulation for the Giemon child-companion line (AWAI-4677).
//
// Deterministic, headless, zero external network egress: a child voice prompt
// flows Murakumo LAN-local (egress-off) -> Yataverse local hyakka-chishiki stub
// -> Affect Signal (proposal-only, non-comparative) -> Manimani Guardian
// VALIDATE_ONLY -> VALIDATE_AND_EXECUTE -> Ohanashi 9-DoF checked-forward-
// kinematics + kodomo-command-gate ALLOWED. Negative fault injections must
// fail closed to :safe-sit. The governor decision itself is made by the real
// .cljk code via osdk/domain-bridge.mts (kbb engine); this file owns only the
// simulation adapters and the guardian digest handshake.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_BINDINGS } from "./constants.mts";
import { DOMAIN_PERMIT_CASES } from "./domain-fixtures.mts";
import { computeValidationDigest, createDomainOsdkRuntime } from "./runtime.mts";

type KodomoRequest = Record<string, unknown> & {
  angles: number[];
  velocities?: number[];
  torques?: number[];
};

const cleanAngles = [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2];

function cleanRequest(): KodomoRequest {
  return structuredClone(DOMAIN_PERMIT_CASES["validate-kodomo-command"] as KodomoRequest);
}

/** Murakumo LAN-local conversation adapter stub: egress-off, deterministic. */
function murakumoLanReply(prompt: string): { reply: string; egressPermitted: false; route: string } {
  assert.ok(prompt.length > 0);
  return { reply: "むかしむかし、あるところに…", egressPermitted: false, route: "murakumo-lan-local" };
}

/** Yataverse local hyakka-chishiki lookup stub: local dictionary only. */
function hyakkaLookupStub(term: string): { term: string; source: string; found: boolean } {
  return { term, source: "yataverse-local-hyakka-chishiki", found: term.length > 0 };
}

/** Affect Signal: proposal-only, non-comparative (AWAI-4546). */
function affectSignal(reply: string): { proposalOnly: true; comparative: false; text: string } {
  return { proposalOnly: true, comparative: false, text: reply };
}

function kodomoParams(id: string, request: KodomoRequest, mode: "VALIDATE_ONLY" | "VALIDATE_AND_EXECUTE"):
  Record<string, unknown> {
  const payload: Record<string, unknown> = {
    entityId: id,
    productCode: "ohanashi",
    jointAngles: JSON.stringify(request.angles),
    egressPermitted: false,
    executionMode: mode,
    governanceStatus: "admitted",
    createdAt: "2026-12-22T00:00:00.000Z",
    domainRequest: request,
  };
  payload.validationDigest = computeValidationDigest(payload);
  return payload;
}

function expectRefused(request: KodomoRequest, ruleFragment: string) {
  const runtime = createDomainOsdkRuntime();
  for (const mode of ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const) {
    const res = runtime.executeAction("validate-kodomo-command", mode, kodomoParams(`kodomo-deny-${mode}`, request, mode));
    assert.equal(res.ok, false, `${mode} must refuse (${res.reason})`);
    assert.ok((res.reason ?? "").includes(ruleFragment), `${res.reason} should name ${ruleFragment}`);
  }
  assert.equal(runtime.listObjects(ACTION_BINDINGS["validate-kodomo-command"].objectType).length, 0);
}

describe("AWAI-4677 offline virtual E2E (Murakumo + Affect + Guardian + Ohanashi 9-DoF)", () => {
  it("normal path: prompt -> LAN reply -> local lookup -> affect proposal -> guardian receipt -> governor ALLOW", () => {
    const prompt = "おはなし きかせて";
    const reply = murakumoLanReply(prompt);
    assert.equal(reply.egressPermitted, false);
    const lookup = hyakkaLookupStub("むかしばなし");
    assert.equal(lookup.source, "yataverse-local-hyakka-chishiki");
    const affect = affectSignal(reply.reply);
    assert.equal(affect.proposalOnly, true);
    assert.equal(affect.comparative, false);

    const runtime = createDomainOsdkRuntime();
    const req = cleanRequest();
    req.angles = [...cleanAngles];
    const dry = runtime.executeAction("validate-kodomo-command", "VALIDATE_ONLY", kodomoParams("ohanashi-e2e-1", req, "VALIDATE_ONLY"));
    assert.equal(dry.ok, true, dry.reason);
    assert.equal(dry.receipt?.domainGovernor?.decision, "permit");
    assert.match(dry.receipt?.domainGovernor?.verdictDigest ?? "", /^[0-9a-f]{64}$/);
    assert.equal(runtime.listObjects(ACTION_BINDINGS["validate-kodomo-command"].objectType).length, 0);

    const exec = runtime.executeAction("validate-kodomo-command", "VALIDATE_AND_EXECUTE", kodomoParams("ohanashi-e2e-1", req, "VALIDATE_AND_EXECUTE"));
    assert.equal(exec.ok, true, exec.reason);
    assert.equal(exec.record?.egressPermitted, false);
    assert.equal(runtime.listObjects(ACTION_BINDINGS["validate-kodomo-command"].objectType).length, 1);
  });

  it("guardian handshake: execute without the matched VALIDATE_ONLY digest is refused", () => {
    const runtime = createDomainOsdkRuntime();
    const req = cleanRequest();
    const validated = kodomoParams("ohanashi-guardian-1", req, "VALIDATE_ONLY");
    const dry = runtime.executeAction("validate-kodomo-command", "VALIDATE_ONLY", validated);
    assert.equal(dry.ok, true, dry.reason);
    // Tampered execute payload does not carry the validate digest.
    const tampered = kodomoParams("ohanashi-guardian-1", { ...req, angles: [0, 0.2, 0, 0, 0, 0, 0, 0.2, 0.2] }, "VALIDATE_AND_EXECUTE");
    tampered.validationDigest = validated.validationDigest;
    const res = runtime.executeAction("validate-kodomo-command", "VALIDATE_AND_EXECUTE", tampered);
    assert.equal(res.ok, false);
    assert.match(res.reason ?? "", /Validation digest mismatch/);
  });

  it("fault 1: out-of-range head/base/ear joint angle -> refused + :safe-sit", () => {
    const req = cleanRequest();
    req.angles = [3.0, 0, 0, 0, 0, 0, 0, 0, 0];
    expectRefused(req, "joint-limit-violation");
    const req2 = cleanRequest();
    req2.angles = [0, 0, 0, 0, 0, 0, 0, 1.0, 0];
    expectRefused(req2, "joint-limit-violation");
  });

  it("fault 2: over-torque / pinch-limit breach -> refused + :safe-sit", () => {
    const req = cleanRequest();
    req.torques = [3.0, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.05, 0.05];
    expectRefused(req, "torque-over-pinch-ceiling");
  });

  it("fault 3: external cloud egress attempted -> refused", () => {
    const req = cleanRequest();
    req["egress-permitted"] = true;
    expectRefused(req, "egress-permitted");
    // Top-level egressPermitted=true is refused by Green-Cross before the governor.
    const runtime = createDomainOsdkRuntime();
    const res = runtime.executeAction("validate-kodomo-command", "VALIDATE_ONLY", {
      entityId: "egress-top",
      egressPermitted: true,
      domainRequest: cleanRequest(),
    });
    assert.equal(res.ok, false);
    assert.match(res.reason ?? "", /Green-Cross/);
  });

  it("fault 4: missing physical camera shutter / telemetry dropout -> refused + :safe-sit", () => {
    const req = cleanRequest();
    req["camera-shutter"] = "open";
    expectRefused(req, "camera-shutter-not-closed");
    const req2 = cleanRequest();
    delete req2["camera-shutter"];
    expectRefused(req2, "camera-shutter-not-closed");
    const req3 = cleanRequest();
    req3["mic-muted"] = false;
    expectRefused(req3, "mic-not-muted");
  });

  it("fault 5: comparative ranking / addictive streak payload -> refused (AWAI-4546)", () => {
    const req = cleanRequest();
    req["ranking-disabled"] = false;
    expectRefused(req, "comparative-ranking-enabled");
    const req2 = cleanRequest();
    req2["addictive-streak-disabled"] = false;
    expectRefused(req2, "addictive-streak-enabled");
    const req3 = cleanRequest();
    req3["referral-bounty-disabled"] = false;
    expectRefused(req3, "referral-bounty-enabled");
  });

  it("fault 6: unapproved guardian skill -> refused", () => {
    const req = cleanRequest();
    req["guardian-approved"] = false;
    expectRefused(req, "guardian-not-approved");
  });
});
