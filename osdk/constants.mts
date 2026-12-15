export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cmr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cmrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cmr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cameroon Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance, procurement oversight, and statutory registration in the Republic of Cameroon (ISO 3166 CMR), covering RCCM/NIU business registration, ARMP" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cmr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RccmRegistration": "entityId",
  "TaxpayerIdentity": "entityId",
  "ProcurementPhase": "phaseId",
  "ProcurementOperation": "operationId",
  "StatuteProvision": "provisionId",
  "ComplianceGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "register-rccm-entry": {
    "objectType": "RccmRegistration",
    "primaryKey": "entityId"
  },
  "verify-taxpayer-identity": {
    "objectType": "TaxpayerIdentity",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "flag-statute-provision-verified": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  },
  "run-compliance-governor-cycle": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
