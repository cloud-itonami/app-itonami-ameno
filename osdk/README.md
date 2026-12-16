<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ameno — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ameno-v1`
- **Display Name**: Ameno Agent Swarm Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `amenoAgentSwarmToRepositoryAnchor` -> `gov.RepositoryAnchor`, `amenoAgentSwarmToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AgentIdentity` (PK: `entityId`) — A registered autonomous agent with a DID-based cryptographic identity, capable of participating in swarm coordination and inference.
- `InferenceSession` (PK: `entityId`) — A running or completed inference session bound to an agent identity, tracking model execution state and resource usage.
- `LoraAdapter` (PK: `entityId`) — A Low-Rank Adaptation weight set trained or loaded for a specific agent or task domain.
- `MemoryVault` (PK: `entityId`) — A persistent memory store for an agent, containing checkpointed context, embeddings, and retrieval-augmented state.
- `SwarmNode` (PK: `entityId`) — A node in the distributed swarm topology, representing a compute endpoint that hosts agent capabilities.
- `ToolDefinition` (PK: `entityId`) — A declarative specification for a tool that agents can invoke, including input schema and execution constraints.
