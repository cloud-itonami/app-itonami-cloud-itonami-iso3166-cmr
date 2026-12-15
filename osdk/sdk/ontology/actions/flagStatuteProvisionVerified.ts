import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagStatuteProvisionVerified {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleNumber: {
      displayName: 'ArticleNumber';
      multiplicity: false;
      nullable: false;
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
    isDirectlyApplicable: {
      displayName: 'IsDirectlyApplicable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionText: {
      displayName: 'ProvisionText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceInstrument: {
      displayName: 'SourceInstrument';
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
   * Mark a statute provision as provenance-verified, updating the lastVerifiedAt timestamp and confirming source availability.
   */
  export interface Params {
    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDirectlyApplicable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly provisionText: ActionParam.PrimitiveType<'string'>;

    readonly sourceInstrument: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a statute provision as provenance-verified, updating the lastVerifiedAt timestamp and confirming source availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagStatuteProvisionVerified.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagStatuteProvisionVerified.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a statute provision as provenance-verified, updating the lastVerifiedAt timestamp and confirming source availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDirectlyApplicable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} provisionText
 * @param {ActionParam.PrimitiveType<"string">} sourceInstrument
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagStatuteProvisionVerified extends ActionDefinition<flagStatuteProvisionVerified.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagStatuteProvisionVerified';
    description: 'Mark a statute provision as provenance-verified, updating the lastVerifiedAt timestamp and confirming source availability.';
    displayName: 'Flag Statute Provision Verified';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: flagStatuteProvisionVerified.ParamsDefinition;
    rid: 'ri.action.flag-statute-provision-verified';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-statute-provision-verified';

    signatures: flagStatuteProvisionVerified.Signatures;
  };
  apiName: 'flagStatuteProvisionVerified';
  type: 'action';
  unsanitizedApiName: 'flag-statute-provision-verified';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagStatuteProvisionVerified: flagStatuteProvisionVerified = {
  apiName: 'flagStatuteProvisionVerified',
  type: 'action',
  unsanitizedApiName: 'flag-statute-provision-verified',
  osdkMetadata: $osdkMetadata,
};
