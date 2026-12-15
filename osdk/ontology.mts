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
  description: "Common governed interface for cloud-itonami/app-itonami-shiharai under ADR-2608130100 and ADR-0093.",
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

export const objShiharaiRequest = defineObject({
  apiName: "ShiharaiRequest",
  displayName: "Payment Request",
  pluralDisplayName: "Payment Requests",
  description: "A payment request record submitted to the shiharai automation pipeline for processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestCode: str(),
    amountYen: int(),
    currencyCode: str(),
    requesterName: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutomationActor = defineObject({
  apiName: "AutomationActor",
  displayName: "Automation Actor",
  pluralDisplayName: "Automation Actors",
  description: "A web automation actor responsible for executing payment workflows via appview UI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    wasmModule: str(),
    actorStatus: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentRecipe = defineObject({
  apiName: "PaymentRecipe",
  displayName: "Payment Recipe",
  pluralDisplayName: "Payment Recipes",
  description: "A BPMN recipe definition orchestrating a specific payment automation workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipeName: str(),
    recipeCategory: str(),
    stepCount: int(),
    estimatedDurationMs: int(),
    isRecurring: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A record of a completed payment settlement including reconciliation details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementCode: str(),
    settledAmountYen: int(),
    reconciliationStatus: str(),
    settledAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorStateSnapshot = defineObject({
  apiName: "ActorStateSnapshot",
  displayName: "Actor State Snapshot",
  pluralDisplayName: "Actor State Snapshots",
  description: "A point-in-time snapshot of an automation actor's internal state for audit and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotVersion: int(),
    statePayload: str(),
    capturedAt: ts(),
    isRestorable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A registry entry mapping kotoba S-form definitions to their runtime bindings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryKey: str(),
    modulePath: str(),
    bindingCount: int(),
    registeredAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestAssignedToActor = defineLink({
  apiName: "requestAssignedToActor",
  one: {
    object: objShiharaiRequest,
    metadata: {
      apiName: "assignedActors",
      displayName: "assignedActors",
      pluralDisplayName: "assignedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomationActor,
    metadata: {
      apiName: "requests",
      displayName: "requests",
      pluralDisplayName: "requests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorExecutesRecipe = defineLink({
  apiName: "actorExecutesRecipe",
  one: {
    object: objAutomationActor,
    metadata: {
      apiName: "executedRecipes",
      displayName: "executedRecipes",
      pluralDisplayName: "executedRecipes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRecipe,
    metadata: {
      apiName: "executingActors",
      displayName: "executingActors",
      pluralDisplayName: "executingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecipeProducesSettlement = defineLink({
  apiName: "recipeProducesSettlement",
  one: {
    object: objPaymentRecipe,
    metadata: {
      apiName: "producedSettlements",
      displayName: "producedSettlements",
      pluralDisplayName: "producedSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "producingRecipe",
      displayName: "producingRecipe",
      pluralDisplayName: "producingRecipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHasStateSnapshot = defineLink({
  apiName: "actorHasStateSnapshot",
  one: {
    object: objAutomationActor,
    metadata: {
      apiName: "stateSnapshots",
      displayName: "stateSnapshots",
      pluralDisplayName: "stateSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorStateSnapshot,
    metadata: {
      apiName: "snapshotOwner",
      displayName: "snapshotOwner",
      pluralDisplayName: "snapshotOwner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryBindsActor = defineLink({
  apiName: "registryEntryBindsActor",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "boundActors",
      displayName: "boundActors",
      pluralDisplayName: "boundActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomationActor,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitPaymentRequest = defineCreateObjectAction({
  objectType: objShiharaiRequest,
  apiName: "submit-payment-request",
  displayName: "Submit Payment Request",
  description: "Creates a new payment request record and assigns it to an available automation actor for processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestCode: reqStr(),
    amountYen: reqInt(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAutomationActor = defineCreateObjectAction({
  objectType: objAutomationActor,
  apiName: "activate-automation-actor",
  displayName: "Activate Automation Actor",
  description: "Brings an automation actor online by initializing its WASM module and establishing heartbeat connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    wasmModule: reqStr(),
    actorStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployPaymentRecipe = defineCreateObjectAction({
  objectType: objPaymentRecipe,
  apiName: "deploy-payment-recipe",
  displayName: "Deploy Payment Recipe",
  description: "Deploys a BPMN recipe definition to the actor runtime and validates step connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipeName: reqStr(),
    recipeCategory: reqStr(),
    stepCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileSettlement = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "reconcile-settlement",
  displayName: "Reconcile Settlement",
  description: "Performs reconciliation of a settlement record against the originating payment request and marks verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementCode: reqStr(),
    settledAmountYen: reqInt(),
    reconciliationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureActorState = defineCreateObjectAction({
  objectType: objActorStateSnapshot,
  apiName: "capture-actor-state",
  displayName: "Capture Actor State",
  description: "Captures a point-in-time snapshot of the automation actor's kotoba state for audit trail and recovery purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotVersion: reqInt(),
    statePayload: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaBinding = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-binding",
  displayName: "Register Kotoba Binding",
  description: "Registers a new kotoba S-form module binding in the registry for runtime resolution by automation actors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryKey: reqStr(),
    modulePath: reqStr(),
    bindingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
