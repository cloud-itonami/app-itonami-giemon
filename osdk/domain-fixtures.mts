// Domain requests for osdk/domain-bridge.test.mts (AWAI-4489 W1). Keys mirror the EDN keys the
// giemon domain reads. The arm is the shipped fixtures/giemon_arm6 (j2 limit +/-2.2 rad, design
// effort 40 N·m); nothing here restates a limit, the bridge reads it from the fixture.
import type { ActionApiName } from "./constants.mts";

const HOME = [0, 0.5, 0, 0, 0, 0];

export const DOMAIN_PERMIT_CASES: Partial<Record<ActionApiName, unknown>> = {
  "validate-articulation-torque": { arm: "giemon_arm6", angles: HOME, product: "otete", kind: "move", safety: "low" },
  "sync-kaigo-governance": { product: "otete", kind: "move" },
  "promote-product-stage": { product: "hitogata" },
  "register-kodomo-unit": { product: "ohanashi" },
  "validate-kodomo-command": {
    arm: "giemon_ohanashi_head",
    product: "ohanashi",
    angles: [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2],
    velocities: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
    torques: [0.5, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.05, 0.05],
    "egress-permitted": false,
    "camera-shutter": "closed",
    "mic-muted": true,
    "privacy-led": true,
    "pii-excluded": true,
    "ranking-disabled": true,
    "addictive-streak-disabled": true,
    "referral-bounty-disabled": true,
    "guardian-approved": true,
  },
  "record-guardian-decision": {
    arm: "giemon_ohanashi_head",
    product: "ohanashi",
    angles: [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2],
    "egress-permitted": false,
    "camera-shutter": "closed",
    "mic-muted": true,
    "privacy-led": true,
    "pii-excluded": true,
    "ranking-disabled": true,
    "addictive-streak-disabled": true,
    "referral-bounty-disabled": true,
    "guardian-approved": true,
  },
  "validate-carrier-pcb": { "board-path": "fixtures/giemon_ohanashi_carrier_pcb/giemon_ohanashi_carrier_pcb.edn" },
  "validate-mechanical-cad": { "cad-path": "fixtures/giemon_ohanashi_cad/giemon_ohanashi_cad.edn" },
};

export const DOMAIN_DENY_CASES: Partial<Record<ActionApiName, ReadonlyArray<{ rule: string; request: unknown }>>> = {
  "validate-articulation-torque": [
    { rule: "joint-limit-violation", request: { arm: "giemon_arm6", angles: [0, 2.5, 0, 0, 0, 0], safety: "low" } },
    { rule: "joint-limit-violation", request: { arm: "giemon_arm6", angles: [0, 0.5], safety: "low" } },
    {
      rule: "actuator-underrated",
      request: {
        arm: "giemon_arm6",
        angles: HOME,
        safety: "low",
        actuators: [
          { joint: "j1", "cont-nm": 40 },
          { joint: "j2", "cont-nm": 10 },
          { joint: "j3", "cont-nm": 40 },
          { joint: "j4", "cont-nm": 20 },
          { joint: "j5", "cont-nm": 10 },
          { joint: "j6", "cont-nm": 8.3 },
        ],
      },
    },
    { rule: "unknown-arm", request: { arm: "giemon_arm99", angles: HOME, safety: "low" } },
  ],
  "sync-kaigo-governance": [
    {
      rule: "safety-class-not-allowed",
      request: { product: "caterpillar", application: "ops", kind: "move", "allowed-safety-classes": ["low", "medium"] },
    },
    { rule: "not-an-action", request: { product: "otete", kind: "teleport" } },
    { rule: "unknown-product", request: { product: "robo9", kind: "move" } },
  ],
  "promote-product-stage": [{ rule: "unknown-product", request: { product: "robo9" } }],
  "register-kodomo-unit": [{ rule: "unknown-child-product", request: { product: "robo9" } }],
  "validate-kodomo-command": [
    {
      rule: "joint-limit-violation",
      request: {
        arm: "giemon_ohanashi_head", product: "ohanashi",
        angles: [0, 1.0, 0, 0, 0, 0, 0, 0, 0],
        "egress-permitted": false, "camera-shutter": "closed", "mic-muted": true,
        "privacy-led": true, "pii-excluded": true, "ranking-disabled": true,
        "addictive-streak-disabled": true, "referral-bounty-disabled": true, "guardian-approved": true,
      },
    },
    {
      rule: "egress-permitted",
      request: {
        arm: "giemon_ohanashi_head", product: "ohanashi",
        angles: [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2],
        "egress-permitted": true, "camera-shutter": "closed", "mic-muted": true,
        "privacy-led": true, "pii-excluded": true, "ranking-disabled": true,
        "addictive-streak-disabled": true, "referral-bounty-disabled": true, "guardian-approved": true,
      },
    },
    {
      rule: "guardian-not-approved",
      request: {
        arm: "giemon_ohanashi_head", product: "ohanashi",
        angles: [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2],
        "egress-permitted": false, "camera-shutter": "closed", "mic-muted": true,
        "privacy-led": true, "pii-excluded": true, "ranking-disabled": true,
        "addictive-streak-disabled": true, "referral-bounty-disabled": true, "guardian-approved": false,
      },
    },
  ],
  "record-guardian-decision": [
    {
      rule: "camera-shutter-not-closed",
      request: {
        arm: "giemon_ohanashi_head", product: "ohanashi",
        angles: [0, 0.1, 0, 0, 0, 0, 0, 0.2, 0.2],
        "egress-permitted": false, "camera-shutter": "open", "mic-muted": true,
        "privacy-led": true, "pii-excluded": true, "ranking-disabled": true,
        "addictive-streak-disabled": true, "referral-bounty-disabled": true, "guardian-approved": true,
      },
    },
  ],
  "validate-carrier-pcb": [
    { rule: "unknown-board", request: { "board-path": "fixtures/giemon_ohanashi_carrier_pcb/nope.edn" } },
  ],
  "validate-mechanical-cad": [
    { rule: "unknown-cad", request: { "cad-path": "fixtures/giemon_ohanashi_cad/nope.edn" } },
  ],

};

/** Requests the real governor routes to human sign-off (escalate, never auto-permit). */
export const DOMAIN_ESCALATE_CASES: Partial<Record<ActionApiName, unknown>> = {
  "validate-articulation-torque": { arm: "giemon_arm6", angles: HOME, safety: "safety-critical" },
  "sync-kaigo-governance": { alert: "fall-detected" },
};
