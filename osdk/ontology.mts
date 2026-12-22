import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGiemonProductModel = defineObject({
  apiName: "GiemonProductModel",
  displayName: "Giemon Product Model",
  pluralDisplayName: "Giemon Product Models",
  description: "A Giemon robot product line entry (Otete, Hitogata, or Caterpillar) with its design stage, URDF fixture path, and articulation axis count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    designStage: str(),
    articulationAxisCount: int(),
    urdfFixturePath: str(),
    isShipping: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArticulationKinematics = defineObject({
  apiName: "ArticulationKinematics",
  displayName: "Articulation Kinematics Record",
  pluralDisplayName: "Articulation Kinematics Records",
  description: "Forward kinematics and torque validation record for a specific joint configuration of a Giemon product model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jointAngles: str(),
    endEffectorPosition: str(),
    peakTorqueNm: dbl(),
    isTorqueValid: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationBenchmark = defineObject({
  apiName: "SimulationBenchmark",
  displayName: "Simulation Benchmark",
  pluralDisplayName: "Simulation Benchmarks",
  description: "A recorded simulation benchmark run with evidence artifacts, scoring metrics, and pass/fail determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkId: str(),
    evidencePath: str(),
    compositeScore: dbl(),
    passThreshold: dbl(),
    isPassed: bool(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Profile",
  pluralDisplayName: "Hermes Profiles",
  description: "A Hermes agent profile configuration with its SOUL directive, cron job schedule, and activation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    soulDirective: str(),
    cronJobCount: int(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSplitContract = defineObject({
  apiName: "SplitContract",
  displayName: "Split Contract",
  pluralDisplayName: "Split Contracts",
  description: "A governance contract governing the split between Giemon-specific and cross-cutting robotics concerns, with egress posture and execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractId: str(),
    governanceDigest: str(),
    signedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGiemonKaigoApplication = defineObject({
  apiName: "GiemonKaigoApplication",
  displayName: "Giemon Kaigo Application",
  pluralDisplayName: "Giemon Kaigo Applications",
  description: "An in-home-care application instance that binds a Giemon product model to a Kaigo governance wrapper and its associated Hermes profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationName: str(),
    careRecipientId: str(),
    governanceWrapperVersion: str(),
    isCareActive: bool(),
    lastCareSession: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductHasKinematics = defineLink({
  apiName: "productHasKinematics",
  one: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "kinematicsRecords",
      displayName: "kinematicsRecords",
      pluralDisplayName: "kinematicsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArticulationKinematics,
    metadata: {
      apiName: "productModel",
      displayName: "productModel",
      pluralDisplayName: "productModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKinematicsValidatedByBenchmark = defineLink({
  apiName: "kinematicsValidatedByBenchmark",
  one: {
    object: objArticulationKinematics,
    metadata: {
      apiName: "benchmarkRuns",
      displayName: "benchmarkRuns",
      pluralDisplayName: "benchmarkRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationBenchmark,
    metadata: {
      apiName: "kinematicsRecord",
      displayName: "kinematicsRecord",
      pluralDisplayName: "kinematicsRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBenchmarkExecutedByProfile = defineLink({
  apiName: "benchmarkExecutedByProfile",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "benchmarkResults",
      displayName: "benchmarkResults",
      pluralDisplayName: "benchmarkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationBenchmark,
    metadata: {
      apiName: "executingProfile",
      displayName: "executingProfile",
      pluralDisplayName: "executingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductGovernedByContract = defineLink({
  apiName: "productGovernedByContract",
  one: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "governanceContracts",
      displayName: "governanceContracts",
      pluralDisplayName: "governanceContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSplitContract,
    metadata: {
      apiName: "governedProduct",
      displayName: "governedProduct",
      pluralDisplayName: "governedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationUsesProduct = defineLink({
  apiName: "applicationUsesProduct",
  one: {
    object: objGiemonKaigoApplication,
    metadata: {
      apiName: "deployedProducts",
      displayName: "deployedProducts",
      pluralDisplayName: "deployedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "applicationInstance",
      displayName: "applicationInstance",
      pluralDisplayName: "applicationInstance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "giemonKaigoOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "giemonKaigoOntologyGovernedRecords",
      displayName: "giemonKaigoOntologyGovernedRecords",
      pluralDisplayName: "giemonKaigoOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "giemonKaigoOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "giemonKaigoOntologyDomainItems",
      displayName: "giemonKaigoOntologyDomainItems",
      pluralDisplayName: "giemonKaigoOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteProductStage = defineCreateObjectAction({
  objectType: objGiemonProductModel,
  apiName: "promote-product-stage",
  displayName: "Promote Product Stage",
  description: "Advance a Giemon product model from in-design to prototype or from prototype to shipping, updating the designStage and isShipping properties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    designStage: reqStr(),
    articulationAxisCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateArticulationTorque = defineCreateObjectAction({
  objectType: objArticulationKinematics,
  apiName: "validate-articulation-torque",
  displayName: "Validate Articulation Torque",
  description: "Run forward kinematics and torque validation on a kinematics record, computing peakTorqueNm, setting isTorqueValid, and stamping validatedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jointAngles: reqStr(),
    endEffectorPosition: reqStr(),
    peakTorqueNm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordBenchmarkEvidence = defineCreateObjectAction({
  objectType: objSimulationBenchmark,
  apiName: "record-benchmark-evidence",
  displayName: "Record Benchmark Evidence",
  description: "Attach evidence artifacts to a benchmark run, compute the compositeScore, and determine isPassed against the passThreshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkId: reqStr(),
    evidencePath: reqStr(),
    compositeScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "activate-hermes-profile",
  displayName: "Activate Hermes Profile",
  description: "Activate a Hermes profile by setting isActive to true and stamping activatedAt, enabling its cron job schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    soulDirective: reqStr(),
    cronJobCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceSplitContract = defineCreateObjectAction({
  objectType: objSplitContract,
  apiName: "enforce-split-contract",
  displayName: "Enforce Split Contract",
  description: "Re-evaluate the split contract governance state, updating executionMode, egressPermitted, and the governanceDigest to reflect current policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractId: reqStr(),
    governanceDigest: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKaigoGovernance = defineCreateObjectAction({
  objectType: objGiemonKaigoApplication,
  apiName: "sync-kaigo-governance",
  displayName: "Sync Kaigo Governance",
  description: "Synchronize the Kaigo application's governor wrapper version and care session state, updating isCareActive and lastCareSession.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationName: reqStr(),
    careRecipientId: reqStr(),
    governanceWrapperVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

// ---------------------------------------------------------------------------
// Child-companion line (AWAI-4677): KodomoCompanionUnit / SafetyEnvelope /
// GuardianDecision. Wave 1 is Giemon Ohanashi (9-DoF desktop companion);
// all three units stay in-design in the .cljk product registry.
// ---------------------------------------------------------------------------

export const objKodomoCompanionUnit = defineObject({
  apiName: "KodomoCompanionUnit",
  displayName: "Kodomo Companion Unit",
  pluralDisplayName: "Kodomo Companion Units",
  description: "A Giemon child-companion robot unit (Ohanashi Wave 1, Tekuteku Wave 2, Issho Wave 3) registered in-design with its kodomo role and 9-DoF Wave 1 fixture path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    kodomoRole: str(),
    dofCount: int(),
    fixturePath: str(),
    isShipping: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyEnvelope = defineObject({
  apiName: "SafetyEnvelope",
  displayName: "Safety Envelope",
  pluralDisplayName: "Safety Envelopes",
  description: "Child-safe joint/velocity/torque envelope for a kodomo command, decided fail-closed by kotoba.giemon.kodomo/kodomo-command-gate (angle-violations, pinch ceiling, privacy telemetry, AWAI-4546 guard).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    jointAngles: str(),
    isWithinLimits: bool(),
    fallbackState: str(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardianDecision = defineObject({
  apiName: "GuardianDecision",
  displayName: "Guardian Decision",
  pluralDisplayName: "Guardian Decisions",
  description: "Manimani Guardian VALIDATE_ONLY -> VALIDATE_AND_EXECUTE receipt for a kodomo skill: the execute payload must carry the digest issued by the matched validate step.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    guardianApproved: bool(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasEnvelope = defineLink({
  apiName: "unitHasEnvelope",
  one: {
    object: objKodomoCompanionUnit,
    metadata: { apiName: "safetyEnvelopes", displayName: "safetyEnvelopes", pluralDisplayName: "safetyEnvelopes", visibility: "NORMAL" },
  },
  toMany: {
    object: objSafetyEnvelope,
    metadata: { apiName: "companionUnit", displayName: "companionUnit", pluralDisplayName: "companionUnit", visibility: "NORMAL" },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnvelopeGuardedByGuardian = defineLink({
  apiName: "envelopeGuardedByGuardian",
  one: {
    object: objSafetyEnvelope,
    metadata: { apiName: "guardianDecisions", displayName: "guardianDecisions", pluralDisplayName: "guardianDecisions", visibility: "NORMAL" },
  },
  toMany: {
    object: objGuardianDecision,
    metadata: { apiName: "safetyEnvelope", displayName: "safetyEnvelope", pluralDisplayName: "safetyEnvelope", visibility: "NORMAL" },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterKodomoUnit = defineCreateObjectAction({
  objectType: objKodomoCompanionUnit,
  apiName: "register-kodomo-unit",
  displayName: "Register Kodomo Unit",
  description: "Register a child-companion unit (ohanashi/tekuteku/issho) in-design; shipping units are refused by the .cljk kodomo governor route.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    kodomoRole: reqStr(),
    dofCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKodomoCommand = defineCreateObjectAction({
  objectType: objSafetyEnvelope,
  apiName: "validate-kodomo-command",
  displayName: "Validate Kodomo Command",
  description: "Run the fail-closed child-safety governor (kodomo-command-gate) over a 9-DoF Ohanashi command: joint limits, velocity caps, pinch ceiling, privacy telemetry, AWAI-4546 guard, guardian receipt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    jointAngles: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGuardianDecision = defineCreateObjectAction({
  objectType: objGuardianDecision,
  apiName: "record-guardian-decision",
  displayName: "Record Guardian Decision",
  description: "Record a Manimani Guardian decision for a kodomo skill; VALIDATE_AND_EXECUTE requires the matching VALIDATE_ONLY digest of the same payload.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skillName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

// ---------------------------------------------------------------------------
// Carrier PCB design (AWAI-4679): CarrierPcbDesign / PcbValidationReceipt.
// Decided fail-closed by kotoba.giemon.pcb/pcb-design-gate via the domain
// bridge (ERC + DRC + SPICE privacy/eFuse + KiCad parity). Fabrication and
// certification stay owner-gated and are never executed by an action here.
// ---------------------------------------------------------------------------

export const objCarrierPcbDesign = defineObject({
  apiName: "CarrierPcbDesign",
  displayName: "Carrier PCB Design",
  pluralDisplayName: "Carrier PCB Designs",
  description: "Wave 1 Giemon Ohanashi carrier PCB EDN design (in-design), validated fail-closed by kotoba.giemon.pcb (ERC/DRC/SPICE/KiCad parity).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boardName: str(),
    boardStatus: str(),
    layerCount: int(),
    fixturePath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPcbValidationReceipt = defineObject({
  apiName: "PcbValidationReceipt",
  displayName: "PCB Validation Receipt",
  pluralDisplayName: "PCB Validation Receipts",
  description: "VALIDATE_ONLY -> VALIDATE_AND_EXECUTE receipt for a carrier PCB design: ERC/DRC/SPICE/KiCad evidence decided by kotoba.giemon.pcb; fabrication remains requiresOwner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boardName: str(),
    ercViolationCount: int(),
    drcViolationCount: int(),
    spicePassed: bool(),
    kicadParityValid: bool(),
    requiresOwner: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignHasReceipt = defineLink({
  apiName: "designHasReceipt",
  one: {
    object: objCarrierPcbDesign,
    metadata: { apiName: "validationReceipts", displayName: "validationReceipts", pluralDisplayName: "validationReceipts", visibility: "NORMAL" },
  },
  toMany: {
    object: objPcbValidationReceipt,
    metadata: { apiName: "carrierPcbDesign", displayName: "carrierPcbDesign", pluralDisplayName: "carrierPcbDesign", visibility: "NORMAL" },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateCarrierPcb = defineCreateObjectAction({
  objectType: objPcbValidationReceipt,
  apiName: "validate-carrier-pcb",
  displayName: "Validate Carrier PCB",
  description: "Run the fail-closed carrier PCB gate (kotoba.giemon.pcb): canonical ERC, DRC, SPICE privacy cutoff + servo eFuse, KiCad S-expression parity. Fabrication/certification stay requiresOwner.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boardName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

// ---------------------------------------------------------------------------
// Mechanical CAD assembly (AWAI-4681): MechanicalCadAssembly / CadValidationReceipt.
// Decided fail-closed by kotoba.giemon.cad/cad-safety-gate via the domain
// bridge (pinch, shutter, AABB, watertight/STEP/STL, CoM/mass, cross-parity).
// Fabrication and ST certification stay owner-gated.
// ---------------------------------------------------------------------------

export const objMechanicalCadAssembly = defineObject({
  apiName: "MechanicalCadAssembly",
  displayName: "Mechanical CAD Assembly",
  pluralDisplayName: "Mechanical CAD Assemblies",
  description: "Wave 1 Giemon Ohanashi parametric CAD EDN assembly (in-design), validated fail-closed by kotoba.giemon.cad.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assemblyName: str(),
    cadStatus: str(),
    fixturePath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCadValidationReceipt = defineObject({
  apiName: "CadValidationReceipt",
  displayName: "CAD Validation Receipt",
  pluralDisplayName: "CAD Validation Receipts",
  description: "VALIDATE_ONLY -> VALIDATE_AND_EXECUTE receipt for a mechanical CAD assembly: pinch/shutter/AABB/watertight/CoM evidence decided by kotoba.giemon.cad; fabrication remains requiresOwner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assemblyName: str(),
    totalMassG: dbl(),
    comRadialMm: dbl(),
    tipMarginMm: dbl(),
    pcbParityPassed: bool(),
    kinematicsParityPassed: bool(),
    stlValid: bool(),
    stepValid: bool(),
    requiresOwner: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCadAssemblyHasReceipt = defineLink({
  apiName: "cadAssemblyHasReceipt",
  one: {
    object: objMechanicalCadAssembly,
    metadata: { apiName: "cadValidationReceipts", displayName: "cadValidationReceipts", pluralDisplayName: "cadValidationReceipts", visibility: "NORMAL" },
  },
  toMany: {
    object: objCadValidationReceipt,
    metadata: { apiName: "mechanicalCadAssembly", displayName: "mechanicalCadAssembly", pluralDisplayName: "mechanicalCadAssembly", visibility: "NORMAL" },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateMechanicalCad = defineCreateObjectAction({
  objectType: objCadValidationReceipt,
  apiName: "validate-mechanical-cad",
  displayName: "Validate Mechanical CAD",
  description: "Run the fail-closed mechanical CAD gate (kotoba.giemon.cad): pinch hazard, physical shutter occlusion/FOV, AABB collision, watertight STEP/STL, mass/CoM tip-over, PCB+kinematics cross-parity. Fabrication/certification stay requiresOwner.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assemblyName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

