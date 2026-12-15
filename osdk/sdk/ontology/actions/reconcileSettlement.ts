import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reconciliationStatus: {
      displayName: 'ReconciliationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAmountYen: {
      displayName: 'SettledAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementCode: {
      displayName: 'SettlementCode';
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
   * Performs reconciliation of a settlement record against the originating payment request and marks verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reconciliationStatus: ActionParam.PrimitiveType<'string'>;

    readonly settledAmountYen: ActionParam.PrimitiveType<'integer'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs reconciliation of a settlement record against the originating payment request and marks verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs reconciliation of a settlement record against the originating payment request and marks verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} reconciliationStatus
 * @param {ActionParam.PrimitiveType<"integer">} settledAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileSettlement extends ActionDefinition<reconcileSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileSettlement';
    description: 'Performs reconciliation of a settlement record against the originating payment request and marks verification status.';
    displayName: 'Reconcile Settlement';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileSettlement.ParamsDefinition;
    rid: 'ri.action.reconcile-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-settlement';

    signatures: reconcileSettlement.Signatures;
  };
  apiName: 'reconcileSettlement';
  type: 'action';
  unsanitizedApiName: 'reconcile-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileSettlement: reconcileSettlement = {
  apiName: 'reconcileSettlement',
  type: 'action',
  unsanitizedApiName: 'reconcile-settlement',
  osdkMetadata: $osdkMetadata,
};
