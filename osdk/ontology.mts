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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3134 under ADR-2608130100 and ADR-0093.",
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

export const objProcessParameterLog = defineObject({
  apiName: "ProcessParameterLog",
  displayName: "Process Parameter Log",
  pluralDisplayName: "Process Parameter Logs",
  description: "A logged measurement or control parameter from a refinery process unit, including temperature, pressure, flow rate, and composition readings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    parameterName: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    timestamp: ts(),
    isWithinSpec: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A proposed or approved maintenance plan for a refinery unit, including task breakdown, scheduling windows, and safety gate approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    safetyGateCleared: bool(),
    estimatedDowntimeHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsComplianceRecord = defineObject({
  apiName: "EmissionsComplianceRecord",
  displayName: "Emissions Compliance Record",
  pluralDisplayName: "Emissions Compliance Records",
  description: "An emissions monitoring record for a refinery unit, tracking regulated pollutants against permit thresholds and regulatory limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitId: str(),
    pollutantType: str(),
    concentration: dbl(),
    permitLimit: dbl(),
    isCompliant: bool(),
    reportingPeriod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefinedProductShipment = defineObject({
  apiName: "RefinedProductShipment",
  displayName: "Refined Product Shipment",
  pluralDisplayName: "Refined Product Shipments",
  description: "A shipment record for refined petroleum or natural gas products, tracking volume, destination, quality certification, and dispatch status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    volumeLiters: int(),
    destinationFacilityId: str(),
    qualityCertification: str(),
    dispatchDate: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefineryUnit = defineObject({
  apiName: "RefineryUnit",
  displayName: "Refinery Unit",
  pluralDisplayName: "Refinery Units",
  description: "A physical processing unit within the refinery plant, such as a crude distillation unit, catalytic cracker, or hydrotreater.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitName: str(),
    unitType: str(),
    designCapacityBpd: int(),
    commissionDate: ts(),
    isOperational: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGateApproval = defineObject({
  apiName: "SafetyGateApproval",
  displayName: "Safety Gate Approval",
  pluralDisplayName: "Safety Gate Approvals",
  description: "An approval record for a critical process-control or maintenance action, enforcing that no LLM-delegated operation proceeds without human safety authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionReference: str(),
    approverId: str(),
    approvalTimestamp: ts(),
    isApproved: bool(),
    conditions: str(),
    expiryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasProcessParameter = defineLink({
  apiName: "unitHasProcessParameter",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "processParameterLogs",
      displayName: "processParameterLogs",
      pluralDisplayName: "processParameterLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessParameterLog,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasMaintenanceSchedule = defineLink({
  apiName: "unitHasMaintenanceSchedule",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasEmissionsRecord = defineLink({
  apiName: "unitHasEmissionsRecord",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "emissionsComplianceRecords",
      displayName: "emissionsComplianceRecords",
      pluralDisplayName: "emissionsComplianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsComplianceRecord,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceRequiresSafetyGate = defineLink({
  apiName: "maintenanceRequiresSafetyGate",
  one: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "safetyGateApprovals",
      displayName: "safetyGateApprovals",
      pluralDisplayName: "safetyGateApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGateApproval,
    metadata: {
      apiName: "maintenanceSchedule",
      displayName: "maintenanceSchedule",
      pluralDisplayName: "maintenanceSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRefineryUnitProducesShipment = defineLink({
  apiName: "refineryUnitProducesShipment",
  one: {
    object: objRefineryUnit,
    metadata: {
      apiName: "refinedProductShipments",
      displayName: "refinedProductShipments",
      pluralDisplayName: "refinedProductShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefinedProductShipment,
    metadata: {
      apiName: "refineryUnit",
      displayName: "refineryUnit",
      pluralDisplayName: "refineryUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProcessParameter = defineCreateObjectAction({
  objectType: objProcessParameterLog,
  apiName: "log-process-parameter",
  displayName: "Log Process Parameter",
  description: "Record a new process parameter measurement for a refinery unit, validating against operating specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitId: reqStr(),
    parameterName: reqStr(),
    measuredValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMaintenanceSchedule = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "propose-maintenance-schedule",
  displayName: "Propose Maintenance Schedule",
  description: "Create a new maintenance schedule proposal for a refinery unit, triggering safety gate review workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSafetyGate = defineCreateObjectAction({
  objectType: objSafetyGateApproval,
  apiName: "approve-safety-gate",
  displayName: "Approve Safety Gate",
  description: "Grant human approval for a critical process-control or maintenance action, enforcing the no-LLM-delegation rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionReference: reqStr(),
    approverId: reqStr(),
    approvalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileEmissionsCompliance = defineCreateObjectAction({
  objectType: objEmissionsComplianceRecord,
  apiName: "file-emissions-compliance",
  displayName: "File Emissions Compliance",
  description: "Record an emissions measurement and automatically evaluate compliance against permit thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitId: reqStr(),
    pollutantType: reqStr(),
    concentration: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRefinedShipment = defineCreateObjectAction({
  objectType: objRefinedProductShipment,
  apiName: "dispatch-refined-shipment",
  displayName: "Dispatch Refined Shipment",
  description: "Create and dispatch a new refined product shipment with quality certification verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    volumeLiters: reqInt(),
    destinationFacilityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
