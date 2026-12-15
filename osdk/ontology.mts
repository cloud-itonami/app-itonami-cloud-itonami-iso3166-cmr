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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cmr under ADR-2608130100 and ADR-0093.",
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

export const objRccmRegistration = defineObject({
  apiName: "RccmRegistration",
  displayName: "RCCM Business Registration",
  pluralDisplayName: "RCCM Business Registrations",
  description: "A commercial and company registry (Registre du Commerce et du Crédit Mobilier) entry issued by MINMIDT for a business entity operating in Cameroon.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rccmNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    capitalAmount: dbl(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxpayerIdentity = defineObject({
  apiName: "TaxpayerIdentity",
  displayName: "Taxpayer Identity (NIU)",
  pluralDisplayName: "Taxpayer Identity (NIU)s",
  description: "A taxpayer identity record issued by the Direction Générale des Impôts (DGI) containing the Numéro d'Identification Unique (NIU) for fiscal obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    niuNumber: str(),
    taxRegime: str(),
    issuedDate: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public procurement lifecycle governed by the Code des marchés publics and ARMP oversight.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    phaseDescription: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    startedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOperation = defineObject({
  apiName: "ProcurementOperation",
  displayName: "Procurement Operation",
  pluralDisplayName: "Procurement Operations",
  description: "A specific public procurement operation tracked through its lifecycle phases, subject to ARMP regulation.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationTitle: str(),
    estimatedValue: dbl(),
    contractType: str(),
    awardedEntityId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A single legal provision from the general-law catalog (OHADA AUSCGIE, Code du Travail, investment codes) applicable to market-entry compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    sourceInstrument: str(),
    articleNumber: str(),
    provisionText: str(),
    isDirectlyApplicable: bool(),
    lastVerifiedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance actor responsible for enforcing market-entry compliance rules, validating RCCM/NIU consistency, and tracking ARMP procurement phase transitions.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    enforcementScope: str(),
    lastRunAt: ts(),
    isOperational: bool(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRccmRegistrationHasTaxpayerIdentity = defineLink({
  apiName: "rccmRegistrationHasTaxpayerIdentity",
  one: {
    object: objRccmRegistration,
    metadata: {
      apiName: "taxpayerIdentity",
      displayName: "taxpayerIdentity",
      pluralDisplayName: "taxpayerIdentity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxpayerIdentity,
    metadata: {
      apiName: "rccmRegistrations",
      displayName: "rccmRegistrations",
      pluralDisplayName: "rccmRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementOperationHasPhase = defineLink({
  apiName: "procurementOperationHasPhase",
  one: {
    object: objProcurementOperation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "procurementOperations",
      displayName: "procurementOperations",
      pluralDisplayName: "procurementOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkProcurementOperationReferencesStatute = defineLink({
  apiName: "procurementOperationReferencesStatute",
  one: {
    object: objProcurementOperation,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "procurementOperations",
      displayName: "procurementOperations",
      pluralDisplayName: "procurementOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkComplianceGovernorOverseesProcurement = defineLink({
  apiName: "complianceGovernorOverseesProcurement",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenOperations",
      displayName: "overseenOperations",
      pluralDisplayName: "overseenOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOperation,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkComplianceGovernorValidatesRegistration = defineLink({
  apiName: "complianceGovernorValidatesRegistration",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "validatedRegistrations",
      displayName: "validatedRegistrations",
      pluralDisplayName: "validatedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRccmRegistration,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionRegisterRccmEntry = defineCreateObjectAction({
  objectType: objRccmRegistration,
  apiName: "register-rccm-entry",
  displayName: "Register RCCM Entry",
  description: "Create or update an RCCM business registration record, validating the legal form against OHADA AUSCGIE requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rccmNumber: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTaxpayerIdentity = defineCreateObjectAction({
  objectType: objTaxpayerIdentity,
  apiName: "verify-taxpayer-identity",
  displayName: "Verify Taxpayer Identity",
  description: "Validate a NIU against DGI records and update the compliance status field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    niuNumber: reqStr(),
    taxRegime: reqStr(),
    issuedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transition a procurement operation to its next phase, enforcing the mandatory sequence defined by the Code des marchés publics.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseCode: reqStr(),
    phaseDescription: reqStr(),
    sequenceOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStatuteProvisionVerified = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "flag-statute-provision-verified",
  displayName: "Flag Statute Provision Verified",
  description: "Mark a statute provision as provenance-verified, updating the lastVerifiedAt timestamp and confirming source availability.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    sourceInstrument: reqStr(),
    articleNumber: reqStr(),
    provisionText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernorCycle = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-governor-cycle",
  displayName: "Run Compliance Governor Cycle",
  description: "Execute a full governor enforcement cycle, checking RCCM/NIU consistency and procurement phase integrity across all linked entities.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    enforcementScope: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
