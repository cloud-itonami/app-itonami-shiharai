export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shiharai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shiharai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shiharaipaymentautomation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShiharai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shiharai Payment Automation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for automated payment request processing, recipe deployment, settlement reconciliation, and Kotoba S-form binding across the cloud-itonami shiharai platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shiharaiPaymentAutomationToRepositoryAnchor",
    "fromObject": "ShiharaiRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shiharaiPaymentAutomationToCanonicalParent",
    "fromObject": "ShiharaiRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "PaymentRecipe": "entityId",
  "SettlementRecord": "entityId",
  "AutomationActor": "entityId",
  "KotobaRegistryEntry": "entityId",
  "ActorStateSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-payment-request": {
    "objectType": "ShiharaiRequest",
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
  "activate-automation-actor": {
    "objectType": "AutomationActor",
    "primaryKey": "entityId"
  },
  "register-kotoba-binding": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "capture-actor-state": {
    "objectType": "ActorStateSnapshot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
