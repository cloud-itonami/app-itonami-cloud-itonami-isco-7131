export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7131" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-713-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.paintingsitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7131" as const;
export const ONTOLOGY_DISPLAY_NAME = "Painting Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 7131 painting-crew job-site scheduling and supply-coordination ontology with governor-gated actor governance, physics-based measurement, and audit-ledger traceability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/painting-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaintingCrewMember": "crewMemberId",
  "JobSite": "siteId",
  "PaintTask": "taskId",
  "SupplyOrder": "orderId",
  "AuditLedgerEntry": "ledgerEntryId",
  "PaintCrewGovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "PaintTask",
    "primaryKey": "taskId"
  },
  "submit-task-for-governance": {
    "objectType": "PaintTask",
    "primaryKey": "taskId"
  },
  "approve-governed-task": {
    "objectType": "PaintTask",
    "primaryKey": "taskId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-governor-policy": {
    "objectType": "PaintCrewGovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
