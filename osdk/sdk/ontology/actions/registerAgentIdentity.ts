import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAgentIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    didIdentifier: {
      displayName: 'DidIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revoked: {
      displayName: 'Revoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    swarmRole: {
      displayName: 'SwarmRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trustScore: {
      displayName: 'TrustScore';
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
   * Registers a new agent identity with a DID-based cryptographic key pair, assigning an initial trust score and swarm role.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly swarmRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly trustScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new agent identity with a DID-based cryptographic key pair, assigning an initial trust score and swarm role.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAgentIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAgentIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new agent identity with a DID-based cryptographic key pair, assigning an initial trust score and swarm role.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didIdentifier
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [revoked]
 * @param {ActionParam.PrimitiveType<"string">} [swarmRole]
 * @param {ActionParam.PrimitiveType<"double">} [trustScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgentIdentity extends ActionDefinition<registerAgentIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgentIdentity';
    description: 'Registers a new agent identity with a DID-based cryptographic key pair, assigning an initial trust score and swarm role.';
    displayName: 'Register Agent Identity';
    modifiedEntities: {
      AgentIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAgentIdentity.ParamsDefinition;
    rid: 'ri.action.register-agent-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-agent-identity';

    signatures: registerAgentIdentity.Signatures;
  };
  apiName: 'registerAgentIdentity';
  type: 'action';
  unsanitizedApiName: 'register-agent-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAgentIdentity: registerAgentIdentity = {
  apiName: 'registerAgentIdentity',
  type: 'action',
  unsanitizedApiName: 'register-agent-identity',
  osdkMetadata: $osdkMetadata,
};
