import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileEmissionsCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concentration: {
      displayName: 'Concentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitLimit: {
      displayName: 'PermitLimit';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    pollutantType: {
      displayName: 'PollutantType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingPeriod: {
      displayName: 'ReportingPeriod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitId: {
      displayName: 'UnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an emissions measurement and automatically evaluate compliance against permit thresholds.
   */
  export interface Params {
    readonly concentration: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitLimit?: ActionParam.PrimitiveType<'double'> | null;

    readonly pollutantType: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriod?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an emissions measurement and automatically evaluate compliance against permit thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileEmissionsCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileEmissionsCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an emissions measurement and automatically evaluate compliance against permit thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} concentration
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"double">} [permitLimit]
 * @param {ActionParam.PrimitiveType<"string">} pollutantType
 * @param {ActionParam.PrimitiveType<"string">} [reportingPeriod]
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileEmissionsCompliance extends ActionDefinition<fileEmissionsCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileEmissionsCompliance';
    description: 'Record an emissions measurement and automatically evaluate compliance against permit thresholds.';
    displayName: 'File Emissions Compliance';
    modifiedEntities: {
      EmissionsComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileEmissionsCompliance.ParamsDefinition;
    rid: 'ri.action.file-emissions-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-emissions-compliance';

    signatures: fileEmissionsCompliance.Signatures;
  };
  apiName: 'fileEmissionsCompliance';
  type: 'action';
  unsanitizedApiName: 'file-emissions-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileEmissionsCompliance: fileEmissionsCompliance = {
  apiName: 'fileEmissionsCompliance',
  type: 'action',
  unsanitizedApiName: 'file-emissions-compliance',
  osdkMetadata: $osdkMetadata,
};
