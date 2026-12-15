import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployPaymentRecipe {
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
    estimatedDurationMs: {
      displayName: 'EstimatedDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recipeCategory: {
      displayName: 'RecipeCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipeName: {
      displayName: 'RecipeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepCount: {
      displayName: 'StepCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Deploys a BPMN recipe definition to the actor runtime and validates step connectivity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recipeCategory: ActionParam.PrimitiveType<'string'>;

    readonly recipeName: ActionParam.PrimitiveType<'string'>;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys a BPMN recipe definition to the actor runtime and validates step connectivity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployPaymentRecipe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployPaymentRecipe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys a BPMN recipe definition to the actor runtime and validates step connectivity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationMs]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"string">} recipeCategory
 * @param {ActionParam.PrimitiveType<"string">} recipeName
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployPaymentRecipe extends ActionDefinition<deployPaymentRecipe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployPaymentRecipe';
    description: 'Deploys a BPMN recipe definition to the actor runtime and validates step connectivity.';
    displayName: 'Deploy Payment Recipe';
    modifiedEntities: {
      PaymentRecipe: {
        created: true;
        modified: false;
      };
    };
    parameters: deployPaymentRecipe.ParamsDefinition;
    rid: 'ri.action.deploy-payment-recipe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-payment-recipe';

    signatures: deployPaymentRecipe.Signatures;
  };
  apiName: 'deployPaymentRecipe';
  type: 'action';
  unsanitizedApiName: 'deploy-payment-recipe';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployPaymentRecipe: deployPaymentRecipe = {
  apiName: 'deployPaymentRecipe',
  type: 'action',
  unsanitizedApiName: 'deploy-payment-recipe',
  osdkMetadata: $osdkMetadata,
};
