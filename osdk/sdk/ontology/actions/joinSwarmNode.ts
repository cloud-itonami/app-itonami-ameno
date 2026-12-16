import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace joinSwarmNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cpuCapacity: {
      displayName: 'CpuCapacity';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    gpuCapacity: {
      displayName: 'GpuCapacity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lastHeartbeatAt: {
      displayName: 'LastHeartbeatAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeIdentifier: {
      displayName: 'NodeIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    online: {
      displayName: 'Online';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new compute node into the swarm topology, performing capacity assessment and establishing heartbeat connectivity.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cpuCapacity: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpuCapacity?: ActionParam.PrimitiveType<'double'> | null;

    readonly joinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly lastHeartbeatAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly online?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new compute node into the swarm topology, performing capacity assessment and establishing heartbeat connectivity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: joinSwarmNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<joinSwarmNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new compute node into the swarm topology, performing capacity assessment and establishing heartbeat connectivity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} cpuCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [gpuCapacity]
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeatAt]
 * @param {ActionParam.PrimitiveType<"string">} nodeIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} [online]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface joinSwarmNode extends ActionDefinition<joinSwarmNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'joinSwarmNode';
    description: 'Registers a new compute node into the swarm topology, performing capacity assessment and establishing heartbeat connectivity.';
    displayName: 'Join Swarm Node';
    modifiedEntities: {
      SwarmNode: {
        created: true;
        modified: false;
      };
    };
    parameters: joinSwarmNode.ParamsDefinition;
    rid: 'ri.action.join-swarm-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'join-swarm-node';

    signatures: joinSwarmNode.Signatures;
  };
  apiName: 'joinSwarmNode';
  type: 'action';
  unsanitizedApiName: 'join-swarm-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const joinSwarmNode: joinSwarmNode = {
  apiName: 'joinSwarmNode',
  type: 'action',
  unsanitizedApiName: 'join-swarm-node',
  osdkMetadata: $osdkMetadata,
};
