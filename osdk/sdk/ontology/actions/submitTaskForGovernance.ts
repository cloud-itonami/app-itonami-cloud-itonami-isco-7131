import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTaskForGovernance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdTimestamp: {
      displayName: 'CreatedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationHours: {
      displayName: 'EstimatedDurationHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskStatus: {
      displayName: 'TaskStatus';
      multiplicity: false;
      nullable: true;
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
   * Transitions a painting task from intake state through the advise and govern pipeline stages, triggering governor evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision: ActionParam.PrimitiveType<'string'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a painting task from intake state through the advise and govern pipeline stages, triggering governor evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTaskForGovernance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTaskForGovernance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a painting task from intake state through the advise and govern pipeline stages, triggering governor evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [createdTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedDurationHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorDecision
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"string">} [taskStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTaskForGovernance extends ActionDefinition<submitTaskForGovernance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTaskForGovernance';
    description: 'Transitions a painting task from intake state through the advise and govern pipeline stages, triggering governor evaluation.';
    displayName: 'Submit Task for Governance';
    modifiedEntities: {
      PaintTask: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTaskForGovernance.ParamsDefinition;
    rid: 'ri.action.submit-task-for-governance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-task-for-governance';

    signatures: submitTaskForGovernance.Signatures;
  };
  apiName: 'submitTaskForGovernance';
  type: 'action';
  unsanitizedApiName: 'submit-task-for-governance';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTaskForGovernance: submitTaskForGovernance = {
  apiName: 'submitTaskForGovernance',
  type: 'action',
  unsanitizedApiName: 'submit-task-for-governance',
  osdkMetadata: $osdkMetadata,
};
