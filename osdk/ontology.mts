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
  description: "Common governed interface for cloud-itonami/app-itonami-ameno under ADR-2608130100 and ADR-0093.",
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

export const objAgentIdentity = defineObject({
  apiName: "AgentIdentity",
  displayName: "Agent Identity",
  pluralDisplayName: "Agent Identitys",
  description: "A DID-based cryptographic identity for an Ameno agent instance, used for authenticated peer-to-peer communication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    publicKeyHash: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    trustLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceSession = defineObject({
  apiName: "InferenceSession",
  displayName: "Inference Session",
  pluralDisplayName: "Inference Sessions",
  description: "A single model inference run, either local (WASM/ONNX) or remote (Ollama), producing generated output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelIdentifier: str(),
    runtimeMode: str(),
    tokenCount: int(),
    latencyMs: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemoryVault = defineObject({
  apiName: "MemoryVault",
  displayName: "Memory Vault",
  pluralDisplayName: "Memory Vaults",
  description: "A persistent memory store for an agent, holding embeddings, conversation history, and RAG context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultNamespace: str(),
    embeddingDimension: int(),
    entryCount: int(),
    isPrivate: bool(),
    lastCheckpoint: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSwarmNode = defineObject({
  apiName: "SwarmNode",
  displayName: "Swarm Node",
  pluralDisplayName: "Swarm Nodes",
  description: "A participant in the Ameno swarm network, capable of coordinating inference, tool execution, and knowledge sharing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeRole: str(),
    connectedPeers: int(),
    uptimeSeconds: int(),
    lastHeartbeat: ts(),
    isDaemon: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objToolDefinition = defineObject({
  apiName: "ToolDefinition",
  displayName: "Tool Definition",
  pluralDisplayName: "Tool Definitions",
  description: "A registered tool that agents can invoke during inference, such as file I/O, web search, or code execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolName: str(),
    toolVersion: str(),
    invocationCount: int(),
    isEnabled: bool(),
    schemaHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoraAdapter = defineObject({
  apiName: "LoraAdapter",
  displayName: "LoRA Adapter",
  pluralDisplayName: "LoRA Adapters",
  description: "A Low-Rank Adaptation weight set used to fine-tune a base model for a specific task or domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterName: str(),
    baseModelId: str(),
    rank: int(),
    trainingLoss: dbl(),
    trainedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentIdentityOwnsMemoryVault = defineLink({
  apiName: "agentIdentityOwnsMemoryVault",
  one: {
    object: objAgentIdentity,
    metadata: {
      apiName: "memoryVaults",
      displayName: "memoryVaults",
      pluralDisplayName: "memoryVaults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemoryVault,
    metadata: {
      apiName: "ownerIdentity",
      displayName: "ownerIdentity",
      pluralDisplayName: "ownerIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSwarmNodeHostsInferenceSession = defineLink({
  apiName: "swarmNodeHostsInferenceSession",
  one: {
    object: objSwarmNode,
    metadata: {
      apiName: "inferenceSessions",
      displayName: "inferenceSessions",
      pluralDisplayName: "inferenceSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInferenceSessionUsesTool = defineLink({
  apiName: "inferenceSessionUsesTool",
  one: {
    object: objInferenceSession,
    metadata: {
      apiName: "toolInvocations",
      displayName: "toolInvocations",
      pluralDisplayName: "toolInvocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objToolDefinition,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoraAdapterAugmentsInference = defineLink({
  apiName: "loraAdapterAugmentsInference",
  one: {
    object: objLoraAdapter,
    metadata: {
      apiName: "augmentedSessions",
      displayName: "augmentedSessions",
      pluralDisplayName: "augmentedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "adapter",
      displayName: "adapter",
      pluralDisplayName: "adapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentIdentityParticipatesInSwarm = defineLink({
  apiName: "agentIdentityParticipatesInSwarm",
  one: {
    object: objAgentIdentity,
    metadata: {
      apiName: "swarmMemberships",
      displayName: "swarmMemberships",
      pluralDisplayName: "swarmMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSwarmNode,
    metadata: {
      apiName: "memberIdentity",
      displayName: "memberIdentity",
      pluralDisplayName: "memberIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAgentIdentity = defineCreateObjectAction({
  objectType: objAgentIdentity,
  apiName: "register-agent-identity",
  displayName: "Register Agent Identity",
  description: "Create and register a new DID-based agent identity, generating key pairs and publishing to the swarm registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    publicKeyHash: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartInferenceSession = defineCreateObjectAction({
  objectType: objInferenceSession,
  apiName: "start-inference-session",
  displayName: "Start Inference Session",
  description: "Launch a new inference session on the specified SwarmNode using the given model and optional LoRA adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelIdentifier: reqStr(),
    runtimeMode: reqStr(),
    tokenCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCheckpointMemoryVault = defineCreateObjectAction({
  objectType: objMemoryVault,
  apiName: "checkpoint-memory-vault",
  displayName: "Checkpoint Memory Vault",
  description: "Persist the current state of a memory vault to durable storage, updating the lastCheckpoint timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultNamespace: reqStr(),
    embeddingDimension: reqInt(),
    entryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJoinSwarmNode = defineCreateObjectAction({
  objectType: objSwarmNode,
  apiName: "join-swarm-node",
  displayName: "Join Swarm Node",
  description: "Register a new node into the swarm network, establishing peer connections and receiving a node role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeRole: reqStr(),
    connectedPeers: reqInt(),
    uptimeSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrainLoraAdapter = defineCreateObjectAction({
  objectType: objLoraAdapter,
  apiName: "train-lora-adapter",
  displayName: "Train LoRA Adapter",
  description: "Initiate or continue training a LoRA adapter on a base model using collected training data from memory vaults.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterName: reqStr(),
    baseModelId: reqStr(),
    rank: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeAgentIdentity = defineCreateObjectAction({
  objectType: objAgentIdentity,
  apiName: "revoke-agent-identity",
  displayName: "Revoke Agent Identity",
  description: "Mark an agent identity as inactive, revoking its ability to participate in swarm communication and inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    publicKeyHash: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
