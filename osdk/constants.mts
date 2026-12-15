export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ameno" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ameno-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.amenoaiagentontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAmeno" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ameno AI Agent Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Ameno distributed AI agent platform covering identity, inference, memory, and swarm orchestration across daemon and browser runtimes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ameno-ai-agent-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AgentIdentity": "entityId",
  "InferenceSession": "entityId",
  "MemoryVault": "entityId",
  "SwarmNode": "entityId",
  "ToolDefinition": "entityId",
  "LoraAdapter": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-agent-identity": {
    "objectType": "AgentIdentity",
    "primaryKey": "entityId"
  },
  "start-inference-session": {
    "objectType": "InferenceSession",
    "primaryKey": "entityId"
  },
  "checkpoint-memory-vault": {
    "objectType": "MemoryVault",
    "primaryKey": "entityId"
  },
  "join-swarm-node": {
    "objectType": "SwarmNode",
    "primaryKey": "entityId"
  },
  "train-lora-adapter": {
    "objectType": "LoraAdapter",
    "primaryKey": "entityId"
  },
  "revoke-agent-identity": {
    "objectType": "AgentIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
