import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementPhase } from './ProcurementPhase.js';
import type { StatuteProvision } from './StatuteProvision.js';
import type { ComplianceGovernor } from './ComplianceGovernor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcurementOperation {
  export type PropertyKeys =
    | 'awardedEntityId'
    | 'contractType'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'operationId'
    | 'operationTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governors: $SingleLinkAccessor<ComplianceGovernor>;
    readonly phases: ProcurementPhase.ObjectSet;
    readonly statuteProvisions: StatuteProvision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwardedEntityId'
     */
    readonly awardedEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractType'
     */
    readonly contractType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OperationTitle'
     */
    readonly operationTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementOperation, ProcurementOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementOperation.Props = keyof ProcurementOperation.Props,
  > = $Osdk.Instance<ProcurementOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementOperation.Props = keyof ProcurementOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementOperation.ObjectSet;
    props: ProcurementOperation.Props;
    linksType: ProcurementOperation.Links;
    strictProps: ProcurementOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'ProcurementOperation';
    description: 'A specific public procurement operation tracked through its lifecycle phases, subject to ARMP regulation.';
    displayName: 'Procurement Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governors: $ObjectMetadata.Link<ComplianceGovernor, false>;
      phases: $ObjectMetadata.Link<ProcurementPhase, true>;
      statuteProvisions: $ObjectMetadata.Link<StatuteProvision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwardedEntityId'
       */
      awardedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractType'
       */
      contractType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationTitle'
       */
      operationTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcurementOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementOperation = {
  type: 'object',
  apiName: 'ProcurementOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementOperation',
  },
} satisfies ProcurementOperation & { internalDoNotUseMetadata: { rid: string } } as ProcurementOperation;
