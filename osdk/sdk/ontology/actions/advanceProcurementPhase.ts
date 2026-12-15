import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProcurementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phaseCode: {
      displayName: 'PhaseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseDescription: {
      displayName: 'PhaseDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Transition a procurement operation to its next phase, enforcing the mandatory sequence defined by the Code des marchés publics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly phaseCode: ActionParam.PrimitiveType<'string'>;

    readonly phaseDescription: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a procurement operation to its next phase, enforcing the mandatory sequence defined by the Code des marchés publics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a procurement operation to its next phase, enforcing the mandatory sequence defined by the Code des marchés publics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} phaseCode
 * @param {ActionParam.PrimitiveType<"string">} phaseDescription
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"integer">} sequenceOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProcurementPhase extends ActionDefinition<advanceProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProcurementPhase';
    description: 'Transition a procurement operation to its next phase, enforcing the mandatory sequence defined by the Code des marchés publics.';
    displayName: 'Advance Procurement Phase';
    modifiedEntities: {
      ProcurementPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProcurementPhase.ParamsDefinition;
    rid: 'ri.action.advance-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-procurement-phase';

    signatures: advanceProcurementPhase.Signatures;
  };
  apiName: 'advanceProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'advance-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProcurementPhase: advanceProcurementPhase = {
  apiName: 'advanceProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'advance-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
