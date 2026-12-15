import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-giemon under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGiemonProductModel = defineObject({
  apiName: "GiemonProductModel",
  displayName: "Giemon Product Model",
  pluralDisplayName: "Giemon Product Models",
  description: "A Giemon-branded robot product line entry such as Otete, Hitogata, or Caterpillar, with lifecycle and articulation metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    productFamily: str(),
    articulationAxisCount: int(),
    developmentStage: str(),
    adrReference: str(),
    urdfPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArticulationKinematics = defineObject({
  apiName: "ArticulationKinematics",
  displayName: "Articulation Kinematics Record",
  pluralDisplayName: "Articulation Kinematics Records",
  description: "Forward kinematics and torque validation record for a Giemon robot's joint chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jointCount: int(),
    maxTorqueNm: dbl(),
    reachMm: dbl(),
    validationStatus: str(),
    validationTimestamp: ts(),
    isTorqueValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationBenchmark = defineObject({
  apiName: "SimulationBenchmark",
  displayName: "Simulation Benchmark",
  pluralDisplayName: "Simulation Benchmarks",
  description: "A recorded simulation benchmark run producing evidence artifacts for robot performance evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkId: str(),
    evidencePath: str(),
    hermesProfile: str(),
    scoreValue: dbl(),
    runTimestamp: ts(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Simulation Profile",
  pluralDisplayName: "Hermes Simulation Profiles",
  description: "A Hermes profile configuration governing a specific simulation mode such as sim, sim-bench, sim-falsify, sim-maint, or sim-rank.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    profileType: str(),
    soulContent: str(),
    configPath: str(),
    cronJobCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGiemonKaigoApplication = defineObject({
  apiName: "GiemonKaigoApplication",
  displayName: "Giemon Kaigo Application",
  pluralDisplayName: "Giemon Kaigo Applications",
  description: "The Giemon Kaigo in-home-care application layer that governs robot mission safety and care scenarios.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationName: str(),
    adrReference: str(),
    governorWrapper: str(),
    governanceDelegation: str(),
    careScenarioCount: int(),
    isGovernanceDelegated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSplitContract = defineObject({
  apiName: "SplitContract",
  displayName: "Kami Provider Split Contract",
  pluralDisplayName: "Kami Provider Split Contracts",
  description: "A contract record defining how the Kami provider splits responsibilities across Giemon subsystems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    providerName: str(),
    contractEdnPath: str(),
    splitRatio: dbl(),
    isEnforced: bool(),
    enforcedSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkBenchmarkRunsOnProfile = defineLink({
  apiName: "benchmarkRunsOnProfile",
  one: {
    object: objSimulationBenchmark,
    metadata: {
      apiName: "benchmarks",
      displayName: "benchmarks",
      pluralDisplayName: "benchmarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesProfile,
    metadata: {
      apiName: "profile",
      displayName: "profile",
      pluralDisplayName: "profile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKaigoUsesProduct = defineLink({
  apiName: "kaigoUsesProduct",
  one: {
    object: objGiemonKaigoApplication,
    metadata: {
      apiName: "usedProducts",
      displayName: "usedProducts",
      pluralDisplayName: "usedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "kaigoApplication",
      displayName: "kaigoApplication",
      pluralDisplayName: "kaigoApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductGovernedByKaigo = defineLink({
  apiName: "productGovernedByKaigo",
  one: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "governedProducts",
      displayName: "governedProducts",
      pluralDisplayName: "governedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonKaigoApplication,
    metadata: {
      apiName: "governingApplication",
      displayName: "governingApplication",
      pluralDisplayName: "governingApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractCoversProduct = defineLink({
  apiName: "contractCoversProduct",
  one: {
    object: objSplitContract,
    metadata: {
      apiName: "coveredProducts",
      displayName: "coveredProducts",
      pluralDisplayName: "coveredProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGiemonProductModel,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateArticulationTorque = defineCreateObjectAction({
  objectType: objArticulationKinematics,
  apiName: "validate-articulation-torque",
  displayName: "Validate Articulation Torque",
  description: "Runs forward kinematics torque validation on all joints of the target kinematics record and updates the validation status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jointCount: reqInt(),
    maxTorqueNm: reqDbl(),
    reachMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteProductStage = defineCreateObjectAction({
  objectType: objGiemonProductModel,
  apiName: "promote-product-stage",
  displayName: "Promote Product Development Stage",
  description: "Advances the development stage of a Giemon product model from in-design to prototype or from prototype to shipping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    productFamily: reqStr(),
    articulationAxisCount: reqInt(),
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
  description: "Creates or updates a simulation benchmark record with evidence path, score, and pass/fail status from a Hermes profile run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkId: reqStr(),
    evidencePath: reqStr(),
    hermesProfile: reqStr(),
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
  description: "Toggles the active state of a Hermes simulation profile and records the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    profileType: reqStr(),
    soulContent: reqStr(),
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
  displayName: "Synchronize Kaigo Governance",
  description: "Triggers a synchronization of the Giemon Kaigo governor wrapper with the shared kotoba-lang/robotics governance library.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationName: reqStr(),
    adrReference: reqStr(),
    governorWrapper: reqStr(),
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
  description: "Activates or deactivates enforcement of a Kami provider split contract and records the enforcement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    providerName: reqStr(),
    contractEdnPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
