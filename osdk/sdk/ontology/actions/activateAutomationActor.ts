import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateAutomationActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorType: {
      displayName: 'ActorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActivated: {
      displayName: 'IsActivated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kotobaBindingCount: {
      displayName: 'KotobaBindingCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    lastStateCaptureAt: {
      displayName: 'LastStateCaptureAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates an automation actor, enabling it to accept recipe assignments and begin processing payment workflows.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActivated: ActionParam.PrimitiveType<'boolean'>;

    readonly kotobaBindingCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly lastStateCaptureAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates an automation actor, enabling it to accept recipe assignments and begin processing payment workflows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateAutomationActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateAutomationActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates an automation actor, enabling it to accept recipe assignments and begin processing payment workflows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActivated
 * @param {ActionParam.PrimitiveType<"integer">} [kotobaBindingCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastStateCaptureAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateAutomationActor extends ActionDefinition<activateAutomationActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateAutomationActor';
    description: 'Activates an automation actor, enabling it to accept recipe assignments and begin processing payment workflows.';
    displayName: 'Activate Automation Actor';
    modifiedEntities: {
      AutomationActor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateAutomationActor.ParamsDefinition;
    rid: 'ri.action.activate-automation-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-automation-actor';

    signatures: activateAutomationActor.Signatures;
  };
  apiName: 'activateAutomationActor';
  type: 'action';
  unsanitizedApiName: 'activate-automation-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateAutomationActor: activateAutomationActor = {
  apiName: 'activateAutomationActor',
  type: 'action',
  unsanitizedApiName: 'activate-automation-actor',
  osdkMetadata: $osdkMetadata,
};
