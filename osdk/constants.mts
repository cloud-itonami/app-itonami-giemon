export const REPO_FULL_NAME = "cloud-itonami/app-itonami-giemon" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-giemon-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.giemonrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGiemon" as const;
export const ONTOLOGY_DISPLAY_NAME = "Giemon Robot Product Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Giemon open-hardware robot product line covering product models, articulation kinematics, simulation benchmarks, and in-home-care application governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/giemon-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GiemonProductModel": "entityId",
  "ArticulationKinematics": "entityId",
  "SimulationBenchmark": "entityId",
  "HermesProfile": "entityId",
  "GiemonKaigoApplication": "entityId",
  "SplitContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-articulation-torque": {
    "objectType": "ArticulationKinematics",
    "primaryKey": "entityId"
  },
  "promote-product-stage": {
    "objectType": "GiemonProductModel",
    "primaryKey": "entityId"
  },
  "record-benchmark-evidence": {
    "objectType": "SimulationBenchmark",
    "primaryKey": "entityId"
  },
  "activate-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  },
  "sync-kaigo-governance": {
    "objectType": "GiemonKaigoApplication",
    "primaryKey": "entityId"
  },
  "enforce-split-contract": {
    "objectType": "SplitContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
