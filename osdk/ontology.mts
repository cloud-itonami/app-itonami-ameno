import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAgentIdentity = defineObject({
  apiName: "AgentIdentity",
  displayName: "Agent Identity",
  pluralDisplayName: "Agent Identitys",
  description: "A registered autonomous agent with a DID-based cryptographic identity, capable of participating in swarm coordination and inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    displayName: str(),
    registrationTimestamp: ts(),
    revoked: bool(),
    trustScore: dbl(),
    swarmRole: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceSession = defineObject({
  apiName: "InferenceSession",
  displayName: "Inference Session",
  pluralDisplayName: "Inference Sessions",
  description: "A running or completed inference session bound to an agent identity, tracking model execution state and resource usage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionIdentifier: str(),
    startedAt: ts(),
    completedAt: ts(),
    tokenCount: int(),
    latencyMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoraAdapter = defineObject({
  apiName: "LoraAdapter",
  displayName: "LoRA Adapter",
  pluralDisplayName: "LoRA Adapters",
  description: "A Low-Rank Adaptation weight set trained or loaded for a specific agent or task domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterIdentifier: str(),
    rank: int(),
    alpha: dbl(),
    trainedAt: ts(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemoryVault = defineObject({
  apiName: "MemoryVault",
  displayName: "Memory Vault",
  pluralDisplayName: "Memory Vaults",
  description: "A persistent memory store for an agent, containing checkpointed context, embeddings, and retrieval-augmented state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultIdentifier: str(),
    embeddingDimension: int(),
    checkpointCount: int(),
    lastCheckpointAt: ts(),
    encrypted: bool(),
    storageBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSwarmNode = defineObject({
  apiName: "SwarmNode",
  displayName: "Swarm Node",
  pluralDisplayName: "Swarm Nodes",
  description: "A node in the distributed swarm topology, representing a compute endpoint that hosts agent capabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeIdentifier: str(),
    joinedAt: ts(),
    cpuCapacity: dbl(),
    gpuCapacity: dbl(),
    online: bool(),
    lastHeartbeatAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objToolDefinition = defineObject({
  apiName: "ToolDefinition",
  displayName: "Tool Definition",
  pluralDisplayName: "Tool Definitions",
  description: "A declarative specification for a tool that agents can invoke, including input schema and execution constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolIdentifier: str(),
    toolName: str(),
    invocationCount: int(),
    lastInvokedAt: ts(),
    requiresEgress: bool(),
    schemaVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentIdentityParticipatesInSession = defineLink({
  apiName: "agentIdentityParticipatesInSession",
  one: {
    object: objAgentIdentity,
    metadata: {
      apiName: "participatingSessions",
      displayName: "participatingSessions",
      pluralDisplayName: "participatingSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "participatingAgent",
      displayName: "participatingAgent",
      pluralDisplayName: "participatingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInferenceSessionUsesLoraAdapter = defineLink({
  apiName: "inferenceSessionUsesLoraAdapter",
  one: {
    object: objInferenceSession,
    metadata: {
      apiName: "usedAdapters",
      displayName: "usedAdapters",
      pluralDisplayName: "usedAdapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoraAdapter,
    metadata: {
      apiName: "usedBySession",
      displayName: "usedBySession",
      pluralDisplayName: "usedBySession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentIdentityOwnsMemoryVault = defineLink({
  apiName: "agentIdentityOwnsMemoryVault",
  one: {
    object: objAgentIdentity,
    metadata: {
      apiName: "ownedVaults",
      displayName: "ownedVaults",
      pluralDisplayName: "ownedVaults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemoryVault,
    metadata: {
      apiName: "ownedByAgent",
      displayName: "ownedByAgent",
      pluralDisplayName: "ownedByAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSwarmNodeHostsAgentIdentity = defineLink({
  apiName: "swarmNodeHostsAgentIdentity",
  one: {
    object: objSwarmNode,
    metadata: {
      apiName: "hostedAgents",
      displayName: "hostedAgents",
      pluralDisplayName: "hostedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentIdentity,
    metadata: {
      apiName: "hostedByNode",
      displayName: "hostedByNode",
      pluralDisplayName: "hostedByNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToolDefinitionInvokedBySession = defineLink({
  apiName: "toolDefinitionInvokedBySession",
  one: {
    object: objToolDefinition,
    metadata: {
      apiName: "invokingSessions",
      displayName: "invokingSessions",
      pluralDisplayName: "invokingSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceSession,
    metadata: {
      apiName: "invokedBySession",
      displayName: "invokedBySession",
      pluralDisplayName: "invokedBySession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "amenoAgentSwarmToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "amenoAgentSwarmGovernedRecords",
      displayName: "amenoAgentSwarmGovernedRecords",
      pluralDisplayName: "amenoAgentSwarmGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentIdentity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "amenoAgentSwarmToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "amenoAgentSwarmDomainItems",
      displayName: "amenoAgentSwarmDomainItems",
      pluralDisplayName: "amenoAgentSwarmDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAgentIdentity = defineCreateObjectAction({
  objectType: objAgentIdentity,
  apiName: "register-agent-identity",
  displayName: "Register Agent Identity",
  description: "Registers a new agent identity with a DID-based cryptographic key pair, assigning an initial trust score and swarm role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    displayName: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Revokes an existing agent identity, setting the revoked flag to true and invalidating all active sessions associated with the agent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    displayName: reqStr(),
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
  description: "Initiates a new inference session for an agent, binding the session to the agent's identity and selecting an execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionIdentifier: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Trains a new LoRA adapter or updates an existing one, computing and storing the validation digest upon completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterIdentifier: reqStr(),
    rank: reqInt(),
    alpha: reqDbl(),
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
  description: "Creates a new checkpoint in the memory vault, capturing the current embedding state and context window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultIdentifier: reqStr(),
    embeddingDimension: reqInt(),
    checkpointCount: reqInt(),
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
  description: "Registers a new compute node into the swarm topology, performing capacity assessment and establishing heartbeat connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeIdentifier: reqStr(),
    joinedAt: reqTs(),
    cpuCapacity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
