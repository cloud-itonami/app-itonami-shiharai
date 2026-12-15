import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureActorState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRestorable: {
      displayName: 'IsRestorable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotVersion: {
      displayName: 'SnapshotVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    statePayload: {
      displayName: 'StatePayload';
      multiplicity: false;
      nullable: false;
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
   * Captures a point-in-time snapshot of the automation actor's kotoba state for audit trail and recovery purposes.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRestorable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotVersion: ActionParam.PrimitiveType<'integer'>;

    readonly statePayload: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Captures a point-in-time snapshot of the automation actor's kotoba state for audit trail and recovery purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureActorState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureActorState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Captures a point-in-time snapshot of the automation actor's kotoba state for audit trail and recovery purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRestorable]
 * @param {ActionParam.PrimitiveType<"integer">} snapshotVersion
 * @param {ActionParam.PrimitiveType<"string">} statePayload
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureActorState extends ActionDefinition<captureActorState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureActorState';
    description: "Captures a point-in-time snapshot of the automation actor's kotoba state for audit trail and recovery purposes.";
    displayName: 'Capture Actor State';
    modifiedEntities: {
      ActorStateSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureActorState.ParamsDefinition;
    rid: 'ri.action.capture-actor-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-actor-state';

    signatures: captureActorState.Signatures;
  };
  apiName: 'captureActorState';
  type: 'action';
  unsanitizedApiName: 'capture-actor-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureActorState: captureActorState = {
  apiName: 'captureActorState',
  type: 'action',
  unsanitizedApiName: 'capture-actor-state',
  osdkMetadata: $osdkMetadata,
};
