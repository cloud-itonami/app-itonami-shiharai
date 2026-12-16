<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shiharai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shiharai-v1`
- **Display Name**: Shiharai Payment Automation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shiharaiPaymentAutomationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shiharaiPaymentAutomationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShiharaiRequest` (PK: `entityId`) — An inbound payment request submitted by an upstream system or operator for processing through the shiharai automation pipeline.
- `PaymentRecipe` (PK: `entityId`) — A BPMN-based automation recipe defining the sequence of steps for executing a specific payment workflow (e.g. flyio, paidy, suidocard-recurring).
- `SettlementRecord` (PK: `entityId`) — A record of a completed payment settlement, capturing the financial outcome and reconciliation state.
- `AutomationActor` (PK: `entityId`) — An autonomous actor responsible for executing payment workflows, managing actor state, and coordinating with the Kotoba registry.
- `KotobaRegistryEntry` (PK: `entityId`) — A registry entry binding a Kotoba S-form concept to an automation actor, enabling governed state and UI behavior.
- `ActorStateSnapshot` (PK: `entityId`) — An immutable point-in-time capture of an automation actor's internal state, used for audit, rollback, and state-machine transitions.
