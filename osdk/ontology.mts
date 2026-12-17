import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPaintingCrewMember = defineObject({
  apiName: "PaintingCrewMember",
  displayName: "Painting Crew Member",
  pluralDisplayName: "Painting Crew Members",
  description: "An individual worker assigned to a painting crew, tracked under the governor-gated actor with identity and safety certification records.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    givenName: str(),
    familyName: str(),
    certificationLevel: str(),
    identityHash: str(),
    hireDate: ts(),
    activeStatus: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobSite = defineObject({
  apiName: "JobSite",
  displayName: "Job Site",
  pluralDisplayName: "Job Sites",
  description: "A physical painting location where crew tasks are scheduled, with structural and environmental measurements recorded by the physics probe.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    surfaceAreaSquareMeters: dbl(),
    structuralRiskScore: dbl(),
    environmentalHumidity: dbl(),
    lastInspection: ts(),
    siteActive: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaintTask = defineObject({
  apiName: "PaintTask",
  displayName: "Paint Task",
  pluralDisplayName: "Paint Tasks",
  description: "A discrete painting assignment within a job site, governed by the actor pipeline (intake → advise → govern → decide → commit).",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    estimatedDurationHours: dbl(),
    governorDecision: str(),
    taskStatus: str(),
    createdTimestamp: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement record for painting materials and equipment, coordinated by the supply-coordination robot.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    materialType: str(),
    quantity: int(),
    unitCost: dbl(),
    orderDate: ts(),
    deliveryDate: ts(),
    orderFulfilled: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing governor decisions, actor state transitions, and physics measurements.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorState: str(),
    governorVerdict: str(),
    measurementPayload: str(),
    ledgerImmutable: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaintCrewGovernorPolicy = defineObject({
  apiName: "PaintCrewGovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A configuration record defining the governor's hard and soft invariants for approving or holding painting operations.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    hardInvariantMaxRisk: dbl(),
    softInvariantMaxDuration: dbl(),
    escalationThreshold: dbl(),
    policyActive: bool(),
    lastModified: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToCrew = defineLink({
  apiName: "assignedToCrew",
  one: {
    object: objPaintTask,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaintingCrewMember,
    metadata: {
      apiName: "assignedTask",
      displayName: "assignedTask",
      pluralDisplayName: "assignedTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkLocatedAtSite = defineLink({
  apiName: "locatedAtSite",
  one: {
    object: objPaintTask,
    metadata: {
      apiName: "siteTasks",
      displayName: "siteTasks",
      pluralDisplayName: "siteTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "siteTask",
      displayName: "siteTask",
      pluralDisplayName: "siteTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkFulfillsOrder = defineLink({
  apiName: "fulfillsOrder",
  one: {
    object: objJobSite,
    metadata: {
      apiName: "siteOrders",
      displayName: "siteOrders",
      pluralDisplayName: "siteOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "orderSite",
      displayName: "orderSite",
      pluralDisplayName: "orderSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkRecordedByLedger = defineLink({
  apiName: "recordedByLedger",
  one: {
    object: objPaintTask,
    metadata: {
      apiName: "taskLedgerEntries",
      displayName: "taskLedgerEntries",
      pluralDisplayName: "taskLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerTask",
      displayName: "ledgerTask",
      pluralDisplayName: "ledgerTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objPaintTask,
    metadata: {
      apiName: "governedTasks",
      displayName: "governedTasks",
      pluralDisplayName: "governedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaintCrewGovernorPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objPaintTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns one or more painting crew members to a specific painting task, validating certification levels against the governor policy.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationHours: reqDbl(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTaskForGovernance = defineCreateObjectAction({
  objectType: objPaintTask,
  apiName: "submit-task-for-governance",
  displayName: "Submit Task for Governance",
  description: "Transitions a painting task from intake state through the advise and govern pipeline stages, triggering governor evaluation.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationHours: reqDbl(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedTask = defineCreateObjectAction({
  objectType: objPaintTask,
  apiName: "approve-governed-task",
  displayName: "Approve Governed Task",
  description: "Provides human-in-the-loop approval for a task that was escalated by the governor, allowing it to proceed to commit.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationHours: reqDbl(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new supply order for painting materials linked to a job site, coordinated by the supply robot.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and ensuring traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objPaintCrewGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies hard or soft invariant thresholds in the governor policy, affecting all future task governance decisions.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    hardInvariantMaxRisk: reqDbl(),
    softInvariantMaxDuration: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
