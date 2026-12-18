<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-giemon — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-giemon-v1`
- **Display Name**: Giemon Kaigo Product Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `giemonKaigoOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `giemonKaigoOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 200 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GiemonProductModel` (PK: `entityId`) — A Giemon robot product line entry (Otete, Hitogata, or Caterpillar) with its design stage, URDF fixture path, and articulation axis count.
- `ArticulationKinematics` (PK: `entityId`) — Forward kinematics and torque validation record for a specific joint configuration of a Giemon product model.
- `SimulationBenchmark` (PK: `entityId`) — A recorded simulation benchmark run with evidence artifacts, scoring metrics, and pass/fail determination.
- `HermesProfile` (PK: `entityId`) — A Hermes agent profile configuration with its SOUL directive, cron job schedule, and activation state.
- `SplitContract` (PK: `entityId`) — A governance contract governing the split between Giemon-specific and cross-cutting robotics concerns, with egress posture and execution mode.
- `GiemonKaigoApplication` (PK: `entityId`) — An in-home-care application instance that binds a Giemon product model to a Kaigo governance wrapper and its associated Hermes profiles.

## Domain-direct runtime (AWAI-4489)

`runtime.mts` no longer admits governed actions on its own. Every action listed in
`domain-bridge.mts` (`DOMAIN_ACTION_ROUTES`) carries a `domainRequest` and is decided, in both
`VALIDATE_ONLY` and `VALIDATE_AND_EXECUTE`, by this repo's real `.cljk` domain code and governor:
`domain-bridge.mts` runs `domain_bridge.cljk` on the kbb SCI engine (`KBB_HOME`, set by the
`awai-ci-clj24` image) with `domain-bridge.nbb.edn` (no `:deps`, so nothing is downloaded) and a
minimal child environment. A `deny` verdict, a missing `domainRequest`, or an unavailable engine
refuses fail-closed; an `escalate` verdict is recorded as `escalated-human-review`. Receipts carry
the verdict's domain, decision and sha256 digest. `domain-bridge.test.mts` asserts a permit case and
governor refusals for every routed action (`domain-fixtures.mts`).

Local run: `KBB_HOME=<kotoba-lang/kotoba checkout> pnpm run check` (the engine is resolved at
`$KBB_HOME/../org-babashka-nbb/cli.js`, or set `KBB_ENGINE`).
