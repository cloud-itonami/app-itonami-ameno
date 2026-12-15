import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startInferenceSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    modelIdentifier: {
      displayName: 'ModelIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimeMode: {
      displayName: 'RuntimeMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tokenCount: {
      displayName: 'TokenCount';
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
   * Launch a new inference session on the specified SwarmNode using the given model and optional LoRA adapter.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly modelIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly runtimeMode: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tokenCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launch a new inference session on the specified SwarmNode using the given model and optional LoRA adapter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startInferenceSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startInferenceSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launch a new inference session on the specified SwarmNode using the given model and optional LoRA adapter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} modelIdentifier
 * @param {ActionParam.PrimitiveType<"string">} runtimeMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} tokenCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startInferenceSession extends ActionDefinition<startInferenceSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startInferenceSession';
    description: 'Launch a new inference session on the specified SwarmNode using the given model and optional LoRA adapter.';
    displayName: 'Start Inference Session';
    modifiedEntities: {
      InferenceSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startInferenceSession.ParamsDefinition;
    rid: 'ri.action.start-inference-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-inference-session';

    signatures: startInferenceSession.Signatures;
  };
  apiName: 'startInferenceSession';
  type: 'action';
  unsanitizedApiName: 'start-inference-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startInferenceSession: startInferenceSession = {
  apiName: 'startInferenceSession',
  type: 'action',
  unsanitizedApiName: 'start-inference-session',
  osdkMetadata: $osdkMetadata,
};
