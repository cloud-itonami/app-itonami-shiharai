export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shiharai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shiharai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shiharaipaymentautomation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShiharai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shiharai Payment Automation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for payment web automation actors, covering payment requests, actor workflows, recipe orchestration, and settlement records within the cloud-itonami shiharai system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shiharai-payment-automation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiharaiRequest": "entityId",
  "AutomationActor": "entityId",
  "PaymentRecipe": "entityId",
  "SettlementRecord": "entityId",
  "ActorStateSnapshot": "entityId",
  "KotobaRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-payment-request": {
    "objectType": "ShiharaiRequest",
    "primaryKey": "entityId"
  },
  "activate-automation-actor": {
    "objectType": "AutomationActor",
    "primaryKey": "entityId"
  },
  "deploy-payment-recipe": {
    "objectType": "PaymentRecipe",
    "primaryKey": "entityId"
  },
  "reconcile-settlement": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "capture-actor-state": {
    "objectType": "ActorStateSnapshot",
    "primaryKey": "entityId"
  },
  "register-kotoba-binding": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
