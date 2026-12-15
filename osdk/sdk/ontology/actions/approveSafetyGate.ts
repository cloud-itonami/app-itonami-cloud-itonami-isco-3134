import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSafetyGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionReference: {
      displayName: 'ActionReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conditions: {
      displayName: 'Conditions';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    expiryTimestamp: {
      displayName: 'ExpiryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Grant human approval for a critical process-control or maintenance action, enforcing the no-LLM-delegation rule.
   */
  export interface Params {
    readonly actionReference: ActionParam.PrimitiveType<'string'>;

    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly conditions?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant human approval for a critical process-control or maintenance action, enforcing the no-LLM-delegation rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSafetyGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSafetyGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grant human approval for a critical process-control or maintenance action, enforcing the no-LLM-delegation rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionReference
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"string">} [conditions]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSafetyGate extends ActionDefinition<approveSafetyGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSafetyGate';
    description: 'Grant human approval for a critical process-control or maintenance action, enforcing the no-LLM-delegation rule.';
    displayName: 'Approve Safety Gate';
    modifiedEntities: {
      SafetyGateApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSafetyGate.ParamsDefinition;
    rid: 'ri.action.approve-safety-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-safety-gate';

    signatures: approveSafetyGate.Signatures;
  };
  apiName: 'approveSafetyGate';
  type: 'action';
  unsanitizedApiName: 'approve-safety-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSafetyGate: approveSafetyGate = {
  apiName: 'approveSafetyGate',
  type: 'action',
  unsanitizedApiName: 'approve-safety-gate',
  osdkMetadata: $osdkMetadata,
};
