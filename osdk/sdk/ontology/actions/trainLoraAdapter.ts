import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace trainLoraAdapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterName: {
      displayName: 'AdapterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    baseModelId: {
      displayName: 'BaseModelId';
      multiplicity: false;
      nullable: false;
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
    rank: {
      displayName: 'Rank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trainedAt: {
      displayName: 'TrainedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trainingLoss: {
      displayName: 'TrainingLoss';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Initiate or continue training a LoRA adapter on a base model using collected training data from memory vaults.
   */
  export interface Params {
    readonly adapterName: ActionParam.PrimitiveType<'string'>;

    readonly baseModelId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rank: ActionParam.PrimitiveType<'integer'>;

    readonly trainedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trainingLoss?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or continue training a LoRA adapter on a base model using collected training data from memory vaults.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trainLoraAdapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trainLoraAdapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or continue training a LoRA adapter on a base model using collected training data from memory vaults.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterName
 * @param {ActionParam.PrimitiveType<"string">} baseModelId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} rank
 * @param {ActionParam.PrimitiveType<"timestamp">} [trainedAt]
 * @param {ActionParam.PrimitiveType<"double">} [trainingLoss]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface trainLoraAdapter extends ActionDefinition<trainLoraAdapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trainLoraAdapter';
    description: 'Initiate or continue training a LoRA adapter on a base model using collected training data from memory vaults.';
    displayName: 'Train LoRA Adapter';
    modifiedEntities: {
      LoraAdapter: {
        created: true;
        modified: false;
      };
    };
    parameters: trainLoraAdapter.ParamsDefinition;
    rid: 'ri.action.train-lora-adapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'train-lora-adapter';

    signatures: trainLoraAdapter.Signatures;
  };
  apiName: 'trainLoraAdapter';
  type: 'action';
  unsanitizedApiName: 'train-lora-adapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const trainLoraAdapter: trainLoraAdapter = {
  apiName: 'trainLoraAdapter',
  type: 'action',
  unsanitizedApiName: 'train-lora-adapter',
  osdkMetadata: $osdkMetadata,
};
