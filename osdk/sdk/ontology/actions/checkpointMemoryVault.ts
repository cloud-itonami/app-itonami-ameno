import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkpointMemoryVault {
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
    embeddingDimension: {
      displayName: 'EmbeddingDimension';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: false;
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
    isPrivate: {
      displayName: 'IsPrivate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCheckpoint: {
      displayName: 'LastCheckpoint';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    vaultNamespace: {
      displayName: 'VaultNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Persist the current state of a memory vault to durable storage, updating the lastCheckpoint timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly embeddingDimension: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrivate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCheckpoint?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultNamespace: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Persist the current state of a memory vault to durable storage, updating the lastCheckpoint timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkpointMemoryVault.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkpointMemoryVault.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Persist the current state of a memory vault to durable storage, updating the lastCheckpoint timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} embeddingDimension
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} entryCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrivate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheckpoint]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vaultNamespace
 */
export interface checkpointMemoryVault extends ActionDefinition<checkpointMemoryVault.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkpointMemoryVault';
    description: 'Persist the current state of a memory vault to durable storage, updating the lastCheckpoint timestamp.';
    displayName: 'Checkpoint Memory Vault';
    modifiedEntities: {
      MemoryVault: {
        created: true;
        modified: false;
      };
    };
    parameters: checkpointMemoryVault.ParamsDefinition;
    rid: 'ri.action.checkpoint-memory-vault';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'checkpoint-memory-vault';

    signatures: checkpointMemoryVault.Signatures;
  };
  apiName: 'checkpointMemoryVault';
  type: 'action';
  unsanitizedApiName: 'checkpoint-memory-vault';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkpointMemoryVault: checkpointMemoryVault = {
  apiName: 'checkpointMemoryVault',
  type: 'action',
  unsanitizedApiName: 'checkpoint-memory-vault',
  osdkMetadata: $osdkMetadata,
};
